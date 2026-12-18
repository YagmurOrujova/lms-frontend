export function getEmbedUrl(url: string | null): string | null {
    if (!url) {
        return null
    }

    const watchMatch = url.match(/youtube\.com\/watch\?v=([\w-]{11})/)
    const shortMatch = url.match(/youtu\.be\/([\w-]{11})/)
    const videoId = watchMatch?.[1] ?? shortMatch?.[1]

    return videoId ? `https://www.youtube.com/embed/${videoId}` : null
}