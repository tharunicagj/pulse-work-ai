import sanitizeHTML from "sanitize-html";

const sanitizeOutput = (text) => {
    return sanitizeHTML(text, {
        allowedTags: [],
        allowedAttributes: {}
    
    }).trim();
};

export default sanitizeOutput;