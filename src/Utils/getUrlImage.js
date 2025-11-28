function getImgUrl (name){
    return new URL(`/image/${name}`,import.meta.url).href
}
export {getImgUrl}