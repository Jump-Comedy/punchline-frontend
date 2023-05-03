
export function makeSlugUrl(slug: string) {
    return `${window.location.protocol}//${window.location.hostname}/${slug ? slug : 'your-url'}`
}