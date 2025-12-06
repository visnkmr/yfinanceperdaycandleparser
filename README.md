# Yahoo Finance JSON to CSV Converter

Converts Yahoo Finance API JSON data to CSV format for per-minute stock data.

## Usage

```bash
# Convert with default input/output files
bun run index.ts

# Specify input and output files
bun run index.ts input.json output.csv
```

## Input Format

Expects JSON in Yahoo Finance format:
```json
{
  "timestamp": [1704067200, 1704067260, ...],
  "indicators": {
    "quote": [
      {
        "low": [150.25, 150.30, ...],
        "volume": [1000000, 1200000, ...],
        "high": [150.35, 150.40, ...],
        "close": [150.30, 150.35, ...],
        "open": [150.28, 150.32, ...]
      }
    ]
  }
}
```

## Output Format

CSV with columns: `timestamp,open,high,low,close,volume`

## Example

```bash
bun run index.ts example.json output.csv
```
