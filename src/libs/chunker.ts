export function chunkText(text: string, size = 500, overlap = 100) {
    const chunks: string[] = [];
    let start = 0;

    while (start < text.length) {
        let end = start + size;

        // Snap end forward to the next sentence boundary so we don't cut mid-sentence
        if (end < text.length) {
            const boundary = text.indexOf(". ", end);
            if (boundary !== -1 && boundary - end < 100) {
                end = boundary + 1;
            }
        }

        chunks.push(text.slice(start, end).trim());
        start = end - overlap; // step back by overlap so adjacent chunks share context
    }

    return chunks.filter(c => c.length > 0);
}
