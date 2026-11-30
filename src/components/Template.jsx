import React, { useContext } from "react";
import Header from "./Header";
import Banner from "./Banner";
import Category from "./Category";
import Products from "./Products";
import Offers from "./Offers";
import Footer from "./Footer";
import Context from "./Context";

const Template = () => {
  const data = useContext(Context);
  console.log(data)
  return (
    <>
      <Header isCart={false}/>
      <Banner />
      <div className="container">
        <Category category={data?.category} />
        <Products products={data.products} />
        <Offers />
      </div>
      <Footer />
    </>
  );
};

export default Template;
