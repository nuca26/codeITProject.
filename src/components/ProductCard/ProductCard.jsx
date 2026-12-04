"use client";
import React from 'react'
import styles from "./ProductCard.module.css"
import Image from "next/image";
import { useRouter } from "next/navigation";

const ProductCard = ({title,imageUrl,price}) => {
    const router=useRouter();

  return (
    <div className={styles.ProductCard} onClick={()=>{router.push("/products/3")}}>
    <Image src={imageUrl}
    alt="Product Image"
    width={250}
    height={300}
    loading="lazy"
     className={styles.productImage}
    />
    <div className={styles.infoCont}>
        <h3>{title}</h3>
        <span>{price + "$"}</span>
    </div>
    </div>
  )
}
export default ProductCard;