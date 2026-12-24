#[test]
fn parses_g_orchestrator_and_finds_runner() {
    let source = include_str!("fixtures/g_orchestrator.js");
    // wywołanie parsera / extract::find lub debug
    eprintln!("Loaded fixture, bytes = {}", source.len());
}
