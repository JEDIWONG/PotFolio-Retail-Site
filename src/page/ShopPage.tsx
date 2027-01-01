import ProductList from "../component/shop/ProductList";
import ShopBanner from "../component/shop/ShopBanner";
import ShopFilter from "../component/shop/ShopFilter";


const ShopPage = ()=>{
    
    return(
        <>
            <ShopBanner/>
            <div className="flex flex-col lg:flex-row gap-8 mr-10 mb-50">

                <ShopFilter
                    onApply={(filters) => {
                        console.log(filters);
                    }}
                />

                <ProductList />

            </div>

        </>
    ); 
}

export default ShopPage; 