
export function makeSlugUrl(slug: string) {
    return `${window.location.protocol}//${window.location.hostname}/${slug ? slug : 'your-url'}`
}

export function getBaseUrl() {
    return `${window.location.protocol}//${window.location.hostname}${window.location.port === '80' || window.location.port === '443' ? '' : (':' + window.location.port)}`
}