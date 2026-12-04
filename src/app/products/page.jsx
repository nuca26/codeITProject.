import React from 'react'
import styles from "./page.module.css";
import ProductCard from '@/components/ProductCard/ProductCard';

const ProductPage = async () => {
    //  "use cache"
    // სერვერის მხარეს fetching
  const Products= await fetch("https://fakestoreapi.com/products");
  const parsedData= await Products.json();
  console.log(parsedData[0]);

// client მხარეს fetching
// const [products,setProducts]=useState(null);
// const getData=async ()=>{
//   const Products= await fetch("https://fakestoreapi.com/products");
//   const parsedData= await Products.json();
//   setProducts(parsedData);
// }
// useEffect(()=>{
//   getData()
// },[]);

    return (
    <main className={styles.mainCont}>
      <h1> Product List: </h1>
      <div className={styles.productListCont}>
        {parsedData?.map((product,index,array)=>{
          return(
      <ProductCard 
      title={product.title}
       imageUrl={product.image}
        price={product.price}
      />
    );
        })}
      </div>
    </main>
    )
};
export default ProductPage;