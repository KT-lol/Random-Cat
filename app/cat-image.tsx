"use client";

import styles from "./page.module.css";
import { fetchImage } from "./fetch-image";
import { useState } from "react";

type CatImageProps ={ 
    url: string;
}

export function CatImage({url}: CatImageProps){
    const [imageUrl, setImageUrl] = useState(url);

    const refreshImage = async ()=> {
        setImageUrl("");
        const image = await fetchImage();
        setImageUrl(image.url);
    }
    
    return (
        <div className={styles.page} >
            <button onClick={refreshImage} className={styles.button}>
                One more cat!
            </button>
            <div className={styles.frame}>
                {(imageUrl && <img src={imageUrl} className={styles.img} />) || <h1>loading...</h1>}    
            </div>
        </div>
    );
}