export async function modifyGoogleDriveLink(url: string, mode: 'preview' | 'templatePreview' | 'form'): Promise<string> {
    if (!url.includes("google.com")) {
        return url;
    }

    const baseUrl = url.replace(/\/(edit|view|preview)(\?.*)?$/, '');

    // Check if the URL is for a Google Form
    if (url.includes("/forms/d/")) {
        return `${baseUrl}/viewform?embedded=true`;
    }

    // Normalize the URL by removing /edit or /view for Docs, Sheets, Slides

    switch (mode) {
        case 'preview':
            return `${baseUrl}/preview`;
        case 'templatePreview':
            return `${baseUrl}/template/preview`;
        case 'form':
            return `${baseUrl}/viewform?embedded=true`;
        default:
            throw new Error("Invalid mode. Use 'preview', 'templatePreview', or 'form'.");
    }
}