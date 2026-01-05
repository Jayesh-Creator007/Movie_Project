const Blog = require('../models/blog.model')

exports.store = async (req, res) => {
    const { b_title, b_category, b_desc , b_image} =req.body
    await Blog.create({b_title,b_category,b_desc,b_image:req.file?.filename})
    res.json("Blog created")
}

exports.index = async (req,res)=>{
    await Blog.find()
    .then((records)=>{
        res.json({
            success:true,
            records
        })
    })
}

exports.update = async (req,res)=>{
    const { id } = req.params
    const { b_title, b_category, b_desc } =req.body
    const updateData = {b_title,b_category,b_desc}
    if(req?.file?.filename){
        updateData.b_image = req?.file?.filename
    }
    await Blog.findByIdAndUpdate(id,updateData)
    res.json(updateData)
}

exports.delete = async (req,res)=>{
    const { id } = req.params
    await Blog.findByIdAndDelete(id)
    res.json("Blog deleted")
}

exports.show = async (req,res)=>{
    const { id } = req.params
    const blog = await Blog.findById(id)
    res.json(blog)
}