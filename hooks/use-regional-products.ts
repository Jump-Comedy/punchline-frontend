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
    'MONCTON-NB': {latitude: 46.088467426326254, longitude: -64.77588412942629}
}
export function sortProductsByLocation(products: Product[]): Product[] {
    const userLocationString = localStorage.getItem("location")
    if (!userLocationString) return products
    const location = JSON.parse(userLocationString) as LocationResult
    const userLocation = {latitude: location.lat, longitude: location.lon}
    products.sort( (a, b) => {
        const va = a.venueArrangement.venue
        const vb = b.venueArrangement.venue
        if (va.lon && va.lat && vb.lat && vb.lon) {
            const venueARegionCity = `${va.city?.name}-${va.province}`.toUpperCase()
            const venueBRegionCity = `${va.city?.name}-${va.province}`.toUpperCase()
            console.log(venueARegionCity, " vs ", venueBRegionCity)
            let venueA, venueB
            if (cityLocations[venueARegionCity] && cityLocations[venueBRegionCity]) {
                console.log("by city")
                venueA = cityLocations[venueARegionCity]
                venueB = cityLocations[venueBRegionCity]
            } else {
                console.log("by venue")
                venueA = {latitude: va.lat, longitude: va.lon}
                venueB = {latitude: vb.lat, longitude: vb.lon}
            }
            const resultA = getDistance(userLocation, venueA)
            const resultB = getDistance(userLocation, venueB)
            console.log("result A", resultA)
            console.log("result B", resultB)
            if (resultA < resultB) {
                console.log("-1")
                return -1
            } else if (resultA > resultB) {
                console.log("1")

                return 1
            } else {
                console.log("0")
                return 0
            }
        } else {
            console.log("00000")
            return 0
        }
    })
    return products
}
export function useRegionalProducts(productsByRegion: ProductsByRegion[]) {
    const cart = useSelector(selectCartState) as Cart
    const [products, setProducts] = useState<Product[]>()
    useEffect(() => {
        if (!cart || !cart.region) return
        const found = productsByRegion.find(pbr => pbr.region.id === cart.region.id)
        if (found) {
            const products = sortProductsByLocation(found.products)
            setProducts(products)
        }
    }, [cart?.region])

    return products
}