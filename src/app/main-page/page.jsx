"use client"
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useState } from "react";
const Page = () => {
    const [product, setProduct] = useState([])
    const [inputValue, setInputValue] = useState({
        Product: "",
        Price: "",
        Stock: "",
    });

    const input = (e) => {
        const { value, name } = e.target
        if (name === "Product") {
            setInputValue({ ...inputValue, Product: value });
        }
        if (name === "Price") {
            setInputValue({ ...inputValue, Price: value });
        }
        if (name === "Stock") {
            setInputValue({ ...inputValue, Stock: value });
        }
    }
    const handle = () => {
        setProduct([...product, { ...inputValue, id: Date.now() }])
    };
    const deleteHandler = () => {
        setProduct((id) => id.filter((item) => item.id !== id));
    };
    console.log(product)
    return (
        <div>
            <Input placeholder="add product" value={inputValue.Product} onChange={input} name="Product"></Input>
            <Input placeholder="add Price" value={inputValue.Price} onChange={input} name="Price"></Input>
            <Input placeholder="add Stock" value={inputValue.Stock} onChange={input} name="Stock"></Input>
            <Button onClick={() => handle()}>Add</Button>
            <div className="flex gap-y-1.5 gap-x-3.5">
                {product.map((item, index) => {
                    return (
                        <div >
                            <Card>
                                <div>
                                    {item.Product}

                                    <div className="flex gap-2.5">${item.Price} • Stock: {item.Stock}</div>
                                </div>
                                <div className="">
                                    <Button >add to card</Button>
                                    <div className="flex justify-end">
                                        <Button>edit</Button>
                                        <Button onClick={() => deleteHandler()}>delete</Button>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    )

                })}
            </div>
            <div>

            </div>
        </div>
    )
}
export default Page