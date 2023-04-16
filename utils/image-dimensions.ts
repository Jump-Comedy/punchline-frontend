export const imageWidthAndHeight = (provideFile: Blob): Promise<{width: number, height: number}> => {
    const imgDimensions = { width: 0, height: 0 };

    return new Promise(resolve => {
        const reader = new FileReader();

        reader.readAsDataURL(provideFile);
        reader.onload = function () {
            const img = new Image();
            if (typeof reader.result === "string") {
                img.src = reader.result;
            }

            img.onload = function () {
                imgDimensions.width = img.width;
                imgDimensions.height = img.height;
                resolve(imgDimensions);
            }
        };
    });
}