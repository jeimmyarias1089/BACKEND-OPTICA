var productosModel = {}
const mongoose = require(`mongoose`)
var Schema = mongoose.Schema


var productosSchema = new Schema({
    nombre:String,
    codigo:String,
    descripcion:String,
    cantidad:Number,
    estado:String,
    precio:Number,
    imagen:String   
})

const Mymodel =mongoose.model("productos",productosSchema)


productosModel.ValidarCodigo = function(post,callback){

   
    Mymodel.findOne({codigo:post.codigo}).then((respuesta) =>{
        if(respuesta ==null){
            return callback({existe:`No`})   
        }
        else{
            return callback({existe:`Si`}) 
        }
    })
        
        
}




productosModel.Guardar = function (post, callback){

    const instancia = new Mymodel
    instancia.nombre = post.nombre
    instancia.codigo = post.codigo
    instancia.descripcion = post.descripcion
    instancia.cantidad = post.cantidad
    instancia.estado = post.estado
    instancia.precio = post.precio
    instancia.imagen = post.imagen
    
    
    

    instancia.save().then((respuesta) => {
        console.log(respuesta)
        return callback({state:true})
    }).catch((error) => {
        console.log(error)
        return callback({state:false})
    })

}


productosModel.Listar = function(post, callback){
    Mymodel.find({},{}).then((respuesta) => {
        return callback({datos:respuesta})   
    })
   
}

productosModel.ListarId = function(post, callback){
    Mymodel.find({_id:post._id},{}).then((respuesta) => {
        return callback({datos:respuesta})   
    })
   
}

productosModel.Actualizar = function(post,callback){


    Mymodel.findOneAndUpdate({_id:post._id},
        {
            nombre:post.nombre,
            descripcion:post.descripcion,
            precio:post.precio,
            cantidad:post.cantidad,
            estado:post.estado,
            imagen:post.imagen,
        }
    ).then((respuesta) => {
        return callback({state:true})
    }).catch((error) =>{
        console.log(error)
    })


}


productosModel.Eliminar = function(post, callback){

    Mymodel.deleteOne({_id:post._id}).then((respuesta) => {
        return callback({state:true})
    }).catch((error) => {
        console.log(error)
    })

}


module.exports.productosModel = productosModel