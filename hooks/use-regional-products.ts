import {useSelector} from "react-redux";
import {selectCartState} from "../store/cart-slice";
import {Cart} from "@medusajs/medusa";
import {useEffect, useState} from "react";
import {LocationResult, Product, ProductsByRegion} from "../models/models";
import {getDistance} from "geolib";

type LatLon = {latitude: number, longitude: number}
const cityLocations: {[id: string]: LatLon} = {
    'TORONTO-ON': {latitude: 43.67095842963419, longitude: -79.38081628727689},
    'VICTORIA-BC': {latitude: 48.42891659776248, longitude: -123.36626498793407},
    'HALIFAX-NS': {latitude: 44.64860198331251, longitude: -63.570072271855345},
    'MONCTON-NB': {latitude: 46.088467426326254, longitude: -64.77588412942629},
    'VANCOUVER-BC': {latitude: 49.283243781600234, longitude: -123.12699637636177}
}
export function sortProductsByLocation(products: Product[]): Product[] {
    const userLocationString = localStorage.getItem("location")
    if (!userLocationString) return products
    const location = JSON.parse(userLocationString) as LocationResult
    const userLocation = {latitude: location.lat, longitude: location.lon}
    products.sort( (a, b) => {
        if (a.externalOrderUrl && !b.externalOrderUrl) {
            return 1
        } else if (!a.externalOrderUrl && b.externalOrderUrl) {
            return -1
        }
        const va = a.venueArrangement.venue
        const vb = b.venueArrangement.venue
        if (va.lon && va.lat && vb.lat && vb.lon) {
            const venueARegionCity = `${va.city?.name}-${va.province}`.toUpperCase()
            const venueBRegionCity = `${vb.city?.name}-${vb.province}`.toUpperCase()
            let venueA, venueB
            if (cityLocations[venueARegionCity] && cityLocations[venueBRegionCity]) {
                venueA = cityLocations[venueARegionCity]
                venueB = cityLocations[venueBRegionCity]
            } else {
                venueA = {latitude: va.lat, longitude: va.lon}
                venueB = {latitude: vb.lat, longitude: vb.lon}
            }
            const resultA = getDistance(userLocation, venueA)
            const resultB = getDistance(userLocation, venueB)
            if (resultA < resultB) {
                return -1
            } else if (resultA > resultB) {
                return 1
            } else {
                return 0
            }
        } else {
            return 0
        }
    })
    return products
}
export function useRegionalProducts(productsByRegion: ProductsByRegion[], sortByLocation = true) {
    const cart = useSelector(selectCartState) as Cart
    const [products, setProducts] = useState<Product[]>()
    useEffect(() => {
        if (!cart || !cart.region) return
        const found = productsByRegion.find(pbr => pbr.region.id === cart.region.id)
        if (found) {
            if (sortByLocation) {
                const products = sortProductsByLocation(found.products)
                setProducts(products)
            } else {
                setProducts(found.products)
            }
        }
    }, [cart?.region])

    return products
}