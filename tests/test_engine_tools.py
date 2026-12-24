"""Engine tooling tests: source locations, diagnostics, formatter, debugger.

Run with: python3 tests/test_engine_tools.py
"""
import contextlib
import io
import json
import os
import pathlib
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
sys.path.insert(0, ROOT)

import kerincilang  # noqa: E402
from dialects.loader import load_dialect  # noqa: E402

FAILED = []


def check(ok, label, detail=""):
    print("PASS" if ok else "FAIL", label, "" if ok else "-> " + str(detail))
    if not ok:
        FAILED.append(label)


def cli_code(code):
    out, err = io.StringIO(), io.StringIO()
    with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
        rc = kerincilang.main(["-c", code])
    return rc, out.getvalue(), err.getvalue()


def source_for(code):
    vocab = load_dialect(code).vocab
    w = vocab.word
    return "\n".join([
        "# dialek: %s" % code,
        "# komentar",
        "%s kali2(n) {" % w("kw.func"),
        "  %s n * 2" % w("kw.return"),
        "}",
        "%s angka = [1, 2, 3]" % w("kw.var"),
        "%s angka[0] == 1 %s" % (w("kw.if"), w("kw.begin")),
        "  %s kali2(angka[2]) # inline" % w("kw.print"),
        "%s %s {" % (w("kw.end"), w("kw.else")),
        "  %s \"tidak\"" % w("kw.print"),
        "}",
        "",
    ]), vocab


def examples_data():
    text = (pathlib.Path(ROOT) / "site" / "examples.js").read_text(encoding="utf-8")
    match = re.search(r"window\.KRC_EXAMPLES\s*=\s*(\{.*\});\s*$", text, re.S)
    if not match:
        raise AssertionError("site/examples.js has unexpected shape")
    return json.loads(match.group(1))


def diag_valid(diag, code):
    lines = code.replace("\r\n", "\n").replace("\r", "\n").split("\n") or [""]
    return (diag["severity"] in ("error", "warning")
            and isinstance(diag["message"], str) and diag["message"]
            and isinstance(diag["code"], str) and diag["code"]
            and 1 <= diag["line"] <= len(lines)
            and 1 <= diag["col"] <= len(lines[diag["line"] - 1]) + 1
            and diag["line"] <= diag["end_line"] <= len(lines)
            and 1 <= diag["end_col"] <= len(lines[diag["end_line"] - 1]) + 1)


def test_locations():
    src = "barang x = 1\n  nyetak x"
    tokens = kerincilang.tokenize(src, kerincilang.LEGACY)
    check(tokens[0] == ("kw.var", "kw.var", 1),
          "token still compares as a 3-tuple", tokens[0])
    kind, text, line = tokens[0]
    check((kind, text, line) == ("kw.var", "kw.var", 1),
          "token still unpacks as a 3-tuple")
    first = tokens[0]
    check((first.line, first.col, first.end_col) == (1, 1, 7),
          "first token has line/column range", (first.line, first.col, first.end_col))
    name = tokens[1]
    check((name.line, name.col, name.end_col) == (1, 8, 9),
          "identifier column is exact", (name.line, name.col, name.end_col))
    second_line = [t for t in tokens if t[2] == 2 and t[0] != "EOF"][0]
    check((second_line.col, second_line.end_col) == (3, 9),
          "second-line token column skips indentation",
          (second_line.col, second_line.end_col))
    eof = tokens[-1]
    check(eof[0] == "EOF" and eof.line == 2 and eof.col == 11,
          "EOF token carries its position", eof)

    mulai = kerincilang.tokenize("mulai", kerincilang.LEGACY)[0]
    check(mulai[:2] == ("OP", "{") and mulai.raw == "mulai",
          "dialect block word keeps neutral token and raw spelling", mulai)
    check(mulai.col == 1 and mulai.end_col == 6,
          "normalized token keeps source column range",
          (mulai.col, mulai.end_col))

    prog = kerincilang.Parser(
        kerincilang.tokenize("barang x = 1 + 2\nkalu x > 0 { nyetak x }",
                             kerincilang.LEGACY),
        kerincilang.LEGACY).program()
    first_stmt = prog[0]
    check(first_stmt == ("var", "x", ("bin", "+", ("lit", 1), ("lit", 2)), False),
          "AST node still compares as the original tuple", first_stmt)
    check((first_stmt.line, first_stmt.col, first_stmt.end_col) == (1, 1, 17),
          "statement range spans the source line",
          (first_stmt.line, first_stmt.col, first_stmt.end_col))
    value = first_stmt[2]
    check((value.line, value.col, value.end_line, value.end_col) == (1, 12, 1, 17),
          "expression range is precise",
          (value.line, value.col, value.end_line, value.end_col))
    cond = prog[1][1]
    check((cond.line, cond.col, cond.end_col) == (2, 6, 11),
          "condition expression range is precise",
          (cond.line, cond.col, cond.end_col))
    nested = prog[1][2][0]
    check((nested.line, nested.col) == (2, 14), "nested statement line/col",
          (nested.line, nested.col))

    try:
        kerincilang.run_source("barang x = 1\nnyetak x / 0")
    except kerincilang.LangError as err:
        check((err.line, err.col) == (2, 1),
              "runtime errors get best-effort statement location",
              (err.line, err.col))
        check("Pembagian dengan nol" in str(err),
              "runtime error message is unchanged", str(err))
    else:
        check(False, "runtime error should be raised")


def test_diagnose():
    check(kerincilang.diagnose("barang x = 1\nnyetak x") == [],
          "valid legacy source has no diagnostics")
    for code in ("siulak", "koto-payang", "rawang", "semurup", "sungai-liuk",
                 "sungai-penuh"):
        src, _ = source_for(code)
        diags = kerincilang.diagnose(src)
        check(diags == [], "valid %s source has no diagnostics" % code, diags)

    diags = kerincilang.diagnose("barang x = 1\nnyetak @")
    check(len(diags) == 1 and diags[0]["code"] == "msg.syntax.bad_char"
          and (diags[0]["line"], diags[0]["col"], diags[0]["end_col"]) == (2, 8, 9),
          "lexer error has exact range", diags)
    check("Baris 2" in diags[0]["message"] and "@" in diags[0]["message"],
          "lexer diagnostic uses engine dialect message", diags)

    diags = kerincilang.diagnose("barang kelihu = 1")
    check(diags and diags[0]["code"] == "msg.syntax.reserved"
          and (diags[0]["line"], diags[0]["col"], diags[0]["end_col"]) == (1, 8, 14),
          "reserved word has exact range", diags)

    bad_header = "# dialek siulak  \nbarang x = 1"
    diags = kerincilang.diagnose(bad_header)
    check(len(diags) == 1 and diags[0]["code"] == "msg.dialect.header"
          and (diags[0]["line"], diags[0]["col"], diags[0]["end_line"], diags[0]["end_col"])
          == (1, 1, 1, len("# dialek siulak  ") + 1),
          "malformed header is diagnosed on line 1", diags)

    unknown = "# dialek: tidak-ada\nbarang x = 1"
    diags = kerincilang.diagnose(unknown)
    check(len(diags) == 1 and diags[0]["code"] == "msg.dialect.unknown"
          and diags[0]["line"] == 1 and diag_valid(diags[0], unknown),
          "unknown dialect is diagnosed on line 1", diags)

    diags = kerincilang.diagnose("barang x = ")
    check(len(diags) == 1 and diags[0]["code"] == "msg.syntax.unexpected"
          and diags[0]["line"] == 1 and diag_valid(diags[0], "barang x = "),
          "parser error at EOL has a valid range", diags)

    diags = kerincilang.diagnose("putuh")
    check(diags and diags[0]["code"] == "msg.loop.break_outside"
          and (diags[0]["line"], diags[0]["col"]) == (1, 1),
          "break outside loop gets its keyword range", diags)
    diags = kerincilang.diagnose("balik 1")
    check(diags and diags[0]["code"] == "msg.func.return_outside"
          and (diags[0]["line"], diags[0]["col"]) == (1, 1),
          "return outside function gets its keyword range", diags)
    diags = kerincilang.diagnose("(1 + 2) = 3")
    check(diags and diags[0]["code"] == "msg.syntax.assign_target",
          "bad assignment target is diagnosed", diags)
    diags = kerincilang.diagnose("cubo { nyetak 1 }")
    check(diags and diags[0]["code"] == "msg.syntax.try_requires_catch",
          "try without catch is diagnosed", diags)

    for code in ("siulak", "koto-payang", "rawang", "semurup", "sungai-liuk",
                 "sungai-penuh"):
        vocab = load_dialect(code).vocab
        src = "# dialek: %s\n%s x = @\n" % (code, vocab.word("kw.var"))
        diags = kerincilang.diagnose(src)
        check(len(diags) == 1 and diags[0]["code"] == "msg.syntax.bad_char"
              and diag_valid(diags[0], src)
              and diags[0]["message"] == vocab.message(
                  "msg.syntax.bad_char", {"line": 2, "text": repr("@")}),
              "%s diagnostic message is rendered by its vocabulary" % code,
              diags)

    for example in examples_data()["examples"]:
        for code in ("siulak", "koto-payang", "rawang", "semurup", "sungai-liuk",
                 "sungai-penuh"):
            src = example["dialects"][code]["code"]
            diags = kerincilang.diagnose(src)
            check(diags == [], "example %s/%s has no diagnostics"
                  % (example["id"], code), diags)


def test_formatter():
    src, vocab = source_for("siulak")
    formatted = kerincilang.format_source(src)
    check(formatted["diagnostics"] == [] and formatted["changed"] is True,
          "valid source formats cleanly", formatted)
    again = kerincilang.format_source(formatted["code"])
    check(again["code"] == formatted["code"] and again["changed"] is False,
          "formatting is idempotent", again["code"])
    check("  nyetak kali2(angka[2])  # inline" in formatted["code"],
          "block indentation, call spacing, index spacing and inline comment",
          formatted["code"])
    check("kalu angka[0] == 1 mulai" in formatted["code"],
          "dialect words and operator spelling survive formatting",
          formatted["code"])
    check(formatted["code"].startswith("# dialek: siulak\n"),
          "header stays on line 1", formatted["code"])
    for line in formatted["code"].splitlines():
        check(line == line.rstrip(), "no trailing whitespace: %r" % line)
        break

    # Exact spacing corner cases.
    tricky = ("barang x=-1\n"                  # unary minus
              "barang y=[1,2,3]\n"             # list literal
              "barang z=y[0]-x\n"              # binary minus / index
              "barang p={\"a\":1,\"b\":2}\n"   # map literal
              "kalu x<0{nyetak -x} lain {nyetak x}\n")
    result = kerincilang.format_source(tricky)
    check(result["diagnostics"] == [], "tricky source parses", result)
    expected = ("barang x = -1\n"
                "barang y = [1, 2, 3]\n"
                "barang z = y[0] - x\n"
                "barang p = { \"a\": 1, \"b\": 2 }\n"
                "kalu x < 0 { nyetak -x } lain { nyetak x }\n")
    check(result["code"] == expected, "spacing normalizes around operators and braces",
          result["code"])
    check(kerincilang.format_source(result["code"])["code"] == expected,
          "tricky formatting is idempotent")
    rc1, out1, err1 = cli_code(tricky)
    rc2, out2, err2 = cli_code(result["code"])
    check((rc1, out1, err1) == (rc2, out2, err2),
          "tricky program behaves identically after formatting",
          ((rc1, out1, err1), (rc2, out2, err2)))

    # Comments, strings, blank lines, CRLF and dialect block words.
    messy = ("# dialek: siulak   \r\n"
             "barang s = \"# bukan komentar\"\r\n"
             "\r\n\r\n\r\n"
             "kalu betul {\r\n"
             "# komentar di dalam\r\n"
             "nyetak s   # komentar akhir\r\n"
             "}\r\n")
    messy_result = kerincilang.format_source(messy)
    code = messy_result["code"]
    check(code.splitlines()[0] == "# dialek: siulak" and "\r" not in code,
          "line endings and header trailing whitespace normalize", repr(code))
    check("\"# bukan komentar\"" in code
          and "# komentar di dalam" in code
          and "  # komentar akhir" in code,
          "strings and comments are preserved", code)
    check("    # komentar di dalam" in code and "    nyetak s" in code,
          "standalone comment and code inside a block are indented", code)
    check("\n\n\n" not in code and code.endswith("}\n"),
          "excess blank lines collapse and output ends with a newline", repr(code))
    check(kerincilang.format_source(code)["code"] == code,
          "comment/blank formatting is idempotent")
    rc1, out1, err1 = cli_code(messy)
    rc2, out2, err2 = cli_code(code)
    check((rc1, out1, err1) == (rc2, out2, err2),
          "comments/blank lines preserve behavior", ((rc1, out1, err1), (rc2, out2, err2)))

    broken = "barang x = @\n"
    refused = kerincilang.format_source(broken)
    check(refused["code"] == broken and refused["changed"] is False
          and len(refused["diagnostics"]) == 1,
          "formatter refuses invalid source and returns diagnostics", refused)
    check(kerincilang.format_source("") == {"code": "", "changed": False,
                                            "diagnostics": []},
          "empty source formats to empty")

    for code in ("siulak", "koto-payang", "rawang", "semurup", "sungai-liuk",
                 "sungai-penuh"):
        src, vocab = source_for(code)
        first = kerincilang.format_source(src)
        check(first["diagnostics"] == [], "formatter accepts %s source" % code, first)
        check(kerincilang.format_source(first["code"])["code"] == first["code"],
              "formatter is idempotent for %s" % code)
        for wid in ("kw.func", "kw.return", "kw.var", "kw.print", "kw.if",
                    "kw.else", "kw.begin", "kw.end"):
            word = vocab.word(wid)
            check(word in first["code"],
                  "%s keeps dialect word %s (%s)" % (code, wid, word))
        rc1, out1, err1 = cli_code(src)
        rc2, out2, err2 = cli_code(first["code"])
        check((rc1, out1, err1) == (rc2, out2, err2),
              "%s program runs identically after formatting" % code,
              ((rc1, out1, err1), (rc2, out2, err2)))

    for example in examples_data()["examples"]:
        for code in ("siulak", "koto-payang", "rawang", "semurup", "sungai-liuk",
                 "sungai-penuh"):
            src = example["dialects"][code]["code"]
            formatted = kerincilang.format_source(src)
            check(formatted["diagnostics"] == [],
                  "formatter accepts example %s/%s" % (example["id"], code),
                  formatted["diagnostics"])
            if formatted["diagnostics"]:
                continue
            check(kerincilang.format_source(formatted["code"])["code"] == formatted["code"],
                  "example %s/%s formatting is idempotent" % (example["id"], code))
            expected = (0, example["dialects"][code]["output"], "")
            got_original = cli_code(src)
            got_formatted = cli_code(formatted["code"])
            check(got_original == expected,
                  "original example %s/%s output matches generated output"
                  % (example["id"], code), got_original)
            check(got_formatted == expected,
                  "formatted example %s/%s preserves output and exit"
                  % (example["id"], code), got_formatted)


def test_debugger_basic():
    src = ("guno tambah2(a, b) {\n"
           "  balik a + b\n"
           "}\n"
           "barang x = tambah2(2, 3)\n"
           "nyetak x\n")
    result = kerincilang.debug_source(src, "")
    check(result["status"] == 0 and result["output"] == "5\n"
          and result["error"] is None,
          "debug run produces normal output", {k: result[k] for k in
                                               ("status", "output", "error")})
    check(result["trace_truncated"] is False and result["output_truncated"] is False,
          "small debug trace is complete")
    events = result["events"]
    lines = [e["line"] for e in events]
    check(lines == [1, 4, 2, 5], "steps follow executed statements", lines)
    check([e["depth"] for e in events] == [0, 0, 1, 0],
          "call stack depth changes across the call",
          [e["depth"] for e in events])
    check(events[2]["function"] == "tambah2", "callee frame has function name",
          events[2]["function"])
    check([f["name"] for f in events[2]["stack"]] == ["<program>", "tambah2"],
          "call stack lists program and callee", events[2]["stack"])
    check({v["name"]: v["preview"] for v in events[2]["locals"]} ==
          {"a": "2", "b": "3"},
          "locals snapshot holds parameters", events[2]["locals"])
    globals_last = {v["name"]: v["preview"] for v in events[-1]["globals"]}
    check(globals_last.get("x") == "5" and "tambah2" in globals_last,
          "globals snapshot tracks declarations", globals_last)
    check(all(e["kind"] == "step" and e["index"] == i
              for i, e in enumerate(events)),
          "event indices are sequential")
    check(all(e["output_length"] == 0 for e in events),
          "output length is zero before the print step", events[-1])
    for event in events:
        check(isinstance(event["col"], int) and event["col"] >= 1
              and event["end_col"] >= event["col"]
              and event["stack"] and isinstance(event["globals"], list),
              "event shape is complete at line %s" % event["line"])
        break

    # Output grows and input comes from the supplied text.
    io_src = ("barang nama = tanyo()\n"
              "nyetak \"Hai \" + nama\n"
              "nyetak 7\n")
    io_result = kerincilang.debug_source(io_src, "Kerinci\n")
    check(io_result["status"] == 0 and io_result["output"] == "Hai Kerinci\n7\n",
          "debug captures stdin and stdout", io_result["output"])
    check([e["line"] for e in io_result["events"]] == [1, 2, 3],
          "input program steps all statements",
          [e["line"] for e in io_result["events"]])
    last = io_result["events"][-1]
    check(last["output_length"] == len("Hai Kerinci\n"),
          "step records output produced before it", last["output_length"])
    check({v["name"]: v["preview"] for v in io_result["events"][-1]["globals"]}
          .get("nama") == "Kerinci",
          "input value appears in globals snapshot", io_result["events"][-1]["globals"])

    # Recursion frames and locals.
    rec = ("guno fak(n) {\n"
           "  kalu n <= 1 { balik 1 }\n"
           "  balik n * fak(n - 1)\n"
           "}\n"
           "nyetak fak(4)\n")
    rec_result = kerincilang.debug_source(rec, "")
    check(rec_result["status"] == 0 and rec_result["output"] == "24\n",
          "recursive debug run succeeds", rec_result["output"])
    rec_events = rec_result["events"]
    check(max(e["depth"] for e in rec_events) == 4,
          "recursive call stack reaches depth 4",
          max(e["depth"] for e in rec_events))
    deepest = [e for e in rec_events if e["depth"] == 4]
    check(deepest and deepest[0]["stack"][1]["name"] == "fak"
          and deepest[0]["stack"][-1]["name"] == "fak"
          and len(deepest[0]["stack"]) == 5,
          "deepest stack has program plus four fak frames",
          deepest[0]["stack"] if deepest else None)
    check(any({v["name"]: v["preview"] for v in e["locals"]}.get("n") == "1"
              for e in deepest),
          "deepest frame shows parameter n=1",
          [e["locals"] for e in deepest])
    check(all(e["function"] in ("<program>", "fak") for e in rec_events),
          "function names stay accurate in recursion",
          sorted({e["function"] for e in rec_events}))

    # Loops and caught errors keep a clean trace.
    loop = ("barang i = 0\n"
            "selamo i < 3 {\n"
            "  nyetak i\n"
            "  i = i + 1\n"
            "}\n"
            "cubo { nyetak 1 / 0 } tangkap e { nyetak \"ok: \" + e }\n")
    loop_result = kerincilang.debug_source(loop, "")
    check(loop_result["status"] == 0 and loop_result["error"] is None,
          "loop and caught error finish cleanly", loop_result["error"])
    check(loop_result["output"] == "0\n1\n2\nok: Pembagian dengan nol\n",
          "loop and try/catch output is correct", loop_result["output"])
    check(not any(e["kind"] == "error" for e in loop_result["events"]),
          "caught errors do not create an error event")
    loop_lines = [e["line"] for e in loop_result["events"]]
    check(loop_lines.count(3) == 3 and loop_lines.count(4) == 3,
          "loop body is stepped once per iteration", loop_lines)


def test_debugger_errors_and_caps():
    src = "barang x = 1\nnyetak x / 0\n"
    result = kerincilang.debug_source(src, "")
    check(result["status"] == 1 and result["output"] == "",
          "runtime error stops the debug run", result["status"])
    check(result["error"] and result["error"]["code"] == "msg.value.div_zero"
          and (result["error"]["line"], result["error"]["col"]) == (2, 1),
          "runtime error result carries location and code", result["error"])
    error_events = [e for e in result["events"] if e["kind"] == "error"]
    check(len(error_events) == 1 and error_events[0]["line"] == 2
          and "Pembagian dengan nol" in error_events[0]["message"],
          "error event has message and location", error_events)
    check([e["kind"] for e in result["events"]] == ["step", "step", "error"],
          "normal steps precede the error event",
          [e["kind"] for e in result["events"]])

    inner = ("guno f(a) {\n"
             "  balik a / 0\n"
             "}\n"
             "barang x = f(2)\n")
    inner_result = kerincilang.debug_source(inner, "")
    error_event = [e for e in inner_result["events"] if e["kind"] == "error"][0]
    check((error_event["line"], error_event["function"]) == (2, "f"),
          "error inside a function points at the failing statement and frame",
          (error_event["line"], error_event["function"]))
    check([f["name"] for f in error_event["stack"]] == ["<program>", "f"],
          "error event keeps the call stack", error_event["stack"])
    check({v["name"]: v["preview"] for v in error_event["locals"]} == {"a": "2"},
          "error event keeps the failing frame locals", error_event["locals"])

    header_error = kerincilang.debug_source("# dialek: tidak-ada\nnyetak 1\n", "")
    check(header_error["status"] == 1 and header_error["events"] == []
          and header_error["error"]["code"] == "msg.dialect.unknown",
          "dialect error returns an empty trace with a diagnostic", header_error)

    # Trace event cap stops an infinite loop quickly.
    unlimited = "selamo betul {\n  barang x = 1\n}\n"
    capped = kerincilang.debug_source(unlimited, "", max_events=25)
    check(capped["trace_truncated"] is True and len(capped["events"]) == 25,
          "trace cap stops at the event limit",
          (capped["trace_truncated"], len(capped["events"])))
    check(capped["status"] == 1 and capped["error"]["code"] == "trace_limit",
          "capped trace reports trace_limit", capped["error"])
    check(capped["events"][-1]["line"] == 1,
          "capped trace ends inside the loop", capped["events"][-1]["line"])

    # Output cap and truncation flag.
    many = "".join("nyetak \"abcdefghij\"\n" for _ in range(20))
    out_capped = kerincilang.debug_source(many, "", output_limit=50)
    check(out_capped["status"] == 0 and len(out_capped["output"]) == 50,
          "debug output respects the byte limit", len(out_capped["output"]))
    check(out_capped["output_truncated"] is True and out_capped["truncated"] is True,
          "debug output truncation is flagged", out_capped["output_truncated"])
    check(all(e["output_length"] <= 50 for e in out_capped["events"]),
          "event output lengths stay within the cap",
          max(e["output_length"] for e in out_capped["events"]))

    # Cycles and long values serialize safely and compactly.
    values = ("barang xs = [1]\n"
              "nambahkah(xs, xs)\n"
              "barang p = {}\n"
              "p[\"self\"] = p\n"
              "barang teks = \"%s\"\n"
              "nyetak panjang(teks)\n" % ("x" * 400))
    val_result = kerincilang.debug_source(values, "")
    check(val_result["status"] == 0 and val_result["output"] == "400\n",
          "cyclic structures run and print normally", val_result["output"])
    last_globals = {v["name"]: v["preview"]
                    for v in val_result["events"][-1]["globals"]}
    check("<...>" in last_globals.get("xs", ""),
          "cyclic list preview is cut safely", last_globals.get("xs"))
    check("<...>" in last_globals.get("p", ""),
          "cyclic map preview is cut safely", last_globals.get("p"))
    check(last_globals.get("teks", "").endswith("...")
          and len(last_globals.get("teks", "")) <= 240,
          "long strings are truncated", last_globals.get("teks"))

    # Headerless dialect selection by code, and dialect error messages.
    for code in ("siulak", "koto-payang", "rawang", "semurup", "sungai-liuk",
                 "sungai-penuh"):
        vocab = load_dialect(code).vocab
        w = vocab.word
        program = ("%s a = 6\n"
                   "%s hasil = a / 0\n" % (w("kw.var"), w("kw.var")))
        dialect_result = kerincilang.debug_source(program, "", code, max_events=100)
        check(dialect_result["status"] == 1
              and dialect_result["error"]["code"] == "msg.value.div_zero"
              and dialect_result["error"]["message"] ==
              vocab.message("msg.value.div_zero")
              and (dialect_result["error"]["line"], dialect_result["error"]["col"])
              == (2, 1),
              "%s debug error uses dialect message and location" % code,
              dialect_result["error"])
        ok_program = "%s x = 2 + 3\n%s x\n" % (w("kw.var"), w("kw.print"))
        ok_result = kerincilang.debug_source(ok_program, "", code)
        check(ok_result["status"] == 0 and ok_result["output"] == "5\n"
              and [e["line"] for e in ok_result["events"]] == [1, 2],
              "%s headerless debug run works when dialect code is passed" % code,
              ok_result)

    # Normal runs remain untouched after debugging.
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        kerincilang.run_source("nyetak 1 + 1")
    check(buf.getvalue() == "2\n", "stdout is restored after debug_source",
          buf.getvalue())
    rc, out, err = cli_code("nyetak 1 + 2")
    check((rc, out, err) == (0, "3\n", ""), "CLI remains unchanged", (rc, out, err))
    rc, out, err = cli_code("nyetak 1 / 0")
    check(rc == 1 and out == "" and err == "Kesalahan: Pembagian dengan nol\n",
          "CLI error text and exit code remain unchanged", (rc, out, err))


def main():
    print("== locations ==")
    test_locations()
    print("== diagnostics ==")
    test_diagnose()
    print("== formatter ==")
    test_formatter()
    print("== debugger basic ==")
    test_debugger_basic()
    print("== debugger errors and caps ==")
    test_debugger_errors_and_caps()
    if FAILED:
        print("\n%d FAILED:" % len(FAILED))
        for label in FAILED:
            print(" -", label)
        sys.exit(1)
    print("\nAll engine tooling checks passed.")


if __name__ == "__main__":
    main()
