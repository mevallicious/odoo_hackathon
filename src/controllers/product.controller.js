import productModel from "../models/product.model.js";
import ImageKit,{toFile} from "@imagekit/nodejs/index.js"


const imagekit = new ImageKit({
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint: process.env.IMAGEKIT_URL
});


export async function createProduct(req,res){
    const {productName,category,price,tax,isKitchenItem,variants,image,active}  = req.body

    let imageUrl = ""

    const file = await imagekit.files.upload({
        file :await toFile(Buffer.from(req.file.buffer),'file'),
        fileName:`product-${Date.now()}`,
        folder:"products"
    })

    const product = await productModel.create({
        productName,
        category,
        price,
        tax,
        isKitchenItem,
        variants: typeof variants === 'string' ? JSON.parse(variants) : variants,
        image :file.url,
        active
    })

    res.status(201).json({
        message:"product is created successfully",
        product
    })
}


export async function getAllProducts(req, res) {
    const products = await productModel.find({ active: true });

    res.status(200).json(products);
}