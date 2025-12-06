interface QuoteData {
  low: number[];
  volume: number[];
  high: number[];
  close: number[];
  open: number[];
}

interface YahooFinanceData {
  timestamp: number[];
  indicators: {
    quote: QuoteData[];
  };
}

function convertToCSV(data: YahooFinanceData): string {
  if (!data.timestamp || !data.indicators?.quote?.[0]) {
    throw new Error("Invalid data structure");
  }

  const quote = data.indicators.quote[0];
  const headers = ['timestamp', 'open', 'high', 'low', 'close', 'volume'];
  
  let csv = headers.join(',') + '\n';
  
  for (let i = 0; i < data.timestamp.length; i++) {
    const row = [
      new Date(data.timestamp[i] * 1000).toISOString(),
      quote.open[i] || '',
      quote.high[i] || '',
      quote.low[i] || '',
      quote.close[i] || '',
      quote.volume[i] || ''
    ];
    csv += row.join(',') + '\n';
  }
  
  return csv;
}

async function main() {
  try {
    const inputFile = process.argv[2] || 'input.json';
    const outputFile = process.argv[3] || 'output.csv';
    
    const file = Bun.file(inputFile);
    if (!await file.exists()) {
      console.error(`Input file ${inputFile} not found`);
      process.exit(1);
    }
    
    const jsonData: YahooFinanceData = await file.json();
    const csvData = convertToCSV(jsonData);
    
    await Bun.write(outputFile, csvData);
    console.log(`Successfully converted ${inputFile} to ${outputFile}`);
    console.log(`Processed ${jsonData.timestamp.length} data points`);
    
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

if (import.meta.main) {
  main();
}

export { convertToCSV, YahooFinanceData };