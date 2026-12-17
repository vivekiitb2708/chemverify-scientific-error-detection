"""ChemVerify: CLI wrapper around the JavaScript reference verifier.

Run Node.js 22+ to score the public, synthetic case set. The JS engine is the
single numerical authority for both the web and CLI, avoiding two divergent
implementations.
"""
import argparse
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent


def main() -> int:
    parser = argparse.ArgumentParser(description='Evaluate synthetic ChemVerify cases')
    parser.add_argument('--output', type=pathlib.Path, default=ROOT/'report.json')
    args = parser.parse_args()
    command = ['node', str(ROOT/'scripts'/'report.js')]
    try:
        completed = subprocess.run(command, cwd=ROOT, check=True, capture_output=True, text=True, encoding='utf-8')
    except (OSError, subprocess.CalledProcessError) as exc:
        print(f'Unable to run verification engine: {exc}', file=sys.stderr)
        return 1
    document = json.loads(completed.stdout)
    args.output.write_text(json.dumps(document, indent=2) + '\n', encoding='utf-8')
    print(f"Cases: {document['summary']['total']}; errors: {document['summary']['errors']}; "
          f"passed: {document['summary']['passes']}; review: {document['summary']['reviews']}")
    print(f'Report: {args.output}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
