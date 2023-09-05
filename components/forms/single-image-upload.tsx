import Image from "next/image";
import {FileInput} from "./file-input";
import * as React from "react";

export default function SingleImageUpload({thumbnail}: {thumbnail: string}) {
    return <div className="card card-compact w-96 bg-base-100 shadow-xl">
        <figure><Image width={400} height={400} src={thumbnail} alt="Test" /></figure>
        <div className="card-body">
            <p>They must be <span className={"font-semibold"}>square and at least 400x400 pixels</span>. Formats allowed: jpg, jpeg, png, tiff, bmp. </p>
            <div className="card-actions justify-center">
                <FileInput label="Featured Image" name="thumbnail"
                           className="file-input file-input-bordered w-full max-w-xs"/>
            </div>
        </div>
    </div>
}