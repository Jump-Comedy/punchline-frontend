import React, {useEffect, useState} from "react";
import ImageUploading, { ImageListType } from "react-images-uploading";
import {useLazyGetImagesQuery, useUploadSingleImageMutation} from "../store/apiSlice";
import {CustomImage} from "../models/models";
import Image from 'next/image'

type ImageUploaderProps = {
    onClose: () => void
    onSelect?: any
}
export default function ImageUploader({onClose, onSelect}: ImageUploaderProps) {
    const [images, setImages] = React.useState<CustomImage[]>();
    const [uploadSingleImage] = useUploadSingleImageMutation()
    const [getImages] = useLazyGetImagesQuery()
    const maxNumber = 69;
    const [render, setRender] = useState(0)

    useEffect(() => {
        const load = async () => {
            setImages(await getImages().unwrap())
        }
        load()
    }, [render])

    const selectImage = (index: number) => {
        console.log("here...", onSelect, images)
        if (onSelect && images) {
            console.log("url is ", images[index].url)
            onSelect({url: images[index].url})
        }
        onClose()

    }

    const onChange = async (
        imageList: ImageListType,
        addUpdateIndex: number[] | undefined
    ) => {
        // data for submit
        if (addUpdateIndex && addUpdateIndex.length) {
            const formData = new FormData()
            // @ts-ignore
            formData.append("file", imageList[addUpdateIndex[0]].file)
            await uploadSingleImage(formData).unwrap();
            setRender(r => r + 1)

        }
        setImages(imageList as never[]);
    };

    if (!images) return <div>Loading...</div>

    return (
        <div className="App">
            <ImageUploading
                multiple
                value={images}
                onChange={onChange}
                maxNumber={maxNumber}
            >
                {({
                      imageList,
                      onImageUpload,
                      onImageRemoveAll,
                      onImageUpdate,
                      onImageRemove,
                      isDragging,
                      dragProps
                  }) => (
                    // write your building UI
                    <div className="upload__image-wrapper">
                        <button className={"btn btn-accent mb-2"}
                            style={isDragging ? { color: "red" } : undefined}
                            onClick={onImageUpload}
                            {...dragProps}
                        >
                            Click to Upload
                        </button>
                        <div className={"flex flex-wrap gap-2"}>
                        {images.map((image, index) => (
                                <Image key={index} onClick={() => selectImage(index)} src={image.url} alt="img" width={100} height={100} />
                        ))}
                        </div>
                    </div>
                )}
            </ImageUploading>
        </div>
    );
}
