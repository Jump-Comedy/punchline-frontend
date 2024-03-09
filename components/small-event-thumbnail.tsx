import Image from "next/image";
import * as React from "react";
import {Product} from "../models/models";

export default function SmallEventThumbnail({product}: {product: Product}) {
    return <div className="flex items-center space-x-3">
        <div className="avatar">
            <div className="mask mask-squircle w-14 h-14">
                {product.thumbnail && <Image src={product.thumbnail} alt={product.title} width={100} height={100}/>}
            </div>
        </div>
    </div>
}
