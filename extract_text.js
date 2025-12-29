const fs = require('fs');
try {
    const content = fs.readFileSync('temp_docx/word/document.xml', 'utf8');
    // Simple regex to strip tags. Not perfect but often sufficient for Requirements docs.
    // We also replace some common XML entities for better readability.
    let text = content.replace(/<w:p>/g, '\n').replace(/<[^>]+>/g, '');
    text = text.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    console.log(text);
} catch (err) {
    console.error(err);
}
