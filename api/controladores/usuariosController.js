var usuariosModel = require(`../modelos/usuariosModel.js`).usuariosModel
var usuariosController = {}
const config = require("../../config.js").config
const nodemailer = require("nodemailer")

usuariosController.Login = function(request, response){
    var post = {
        email:request.body.email,
        password:request.body.password
    }

    if(post.email == undefined || post.email == null || post.email == ""){
        response.json({state:false, mensaje:"El campo email es oblgatorio"})
        return false
    }

    if(post.password == undefined || post.password == null || post.password == ""){
        response.json({state:false, mensaje:"El campo password es oblgatorio"})
        return false
    }

    post.password = SHA256(post.password + config.secret)

    usuariosModel.ValidarActivo(post,function(respuesta){
        if(respuesta.state == false){
            response.json(respuesta)
        }
        else{
            if(respuesta.estado == 0){
                response.json({state:true, mensaje:"Por favor Activar Cuenta"})
            }
            else{
                usuariosModel.Login(post, function(respuesta){
                    request.session._id =respuesta._id
                    request.session.nombre =respuesta.nombre
                    request.session.rol =respuesta.rol
                   response.json(respuesta)
                })
            }
        }
    })

   

}

usuariosController.Registrar                = function(request, response){


    var post = {
        nombre:request.body.nombre,
        email:request.body.email,
        telefono:request.body.telefono,
        password:request.body.password,
        
    }

    if(post.nombre == undefined || post.nombre == null || post.nombre == ""){
        response.json({state:false, mensaje:"El campo nombre es oblgatorio"})
        return false
    }

   
    if(post.email == undefined || post.email == null || post.email == ""){
        response.json({state:false, mensaje:"El campo email es oblgatorio"})
        return false
    }

    if(post.telefono == undefined || post.telefono == null || post.telefono == ""){
        response.json({state:false, mensaje:"El campo telefono es obligatorio"})
        return false
    }

    if(post.password == undefined || post.password == null || post.password == ""){
        response.json({state:false, mensaje:"El campo password es oblgatorio"})
        return false
    }

    post.password = SHA256(post.password + config.secret) 
    
    usuariosModel.ValidarEmail(post,function(respuesta){
        if(respuesta.existe == `Si`){
            response.json({state:false,mensaje:"email ya existe intente con otro"})
        }
        else{
            var azar ="G-" + Math.ceil(Math.random() * (9999 - 1000) + 1000)
            post.codigo = azar

            usuariosModel.Registrar(post, function(respuesta){
                if(respuesta.state ==true){
                    response.json({state:true,mensaje:"Usuario Guardado Correcamente, verfque su bandeja de entrada"})
                    //enviar correo

                    

                    const transporter = nodemailer.createTransport({
                        host:config.email.host,
                        port:config.email.port,
                        secure:false,
                        requireTLS:true,
                        auth:{
                            user:config.email.user,
                            pass:config.email.pass
                        }
                    })
                    var mailOptions = {
                        from:config.email.user,
                        to:post.email,
                        subject:"Verifica tu cuenta con el Codigo" + azar,
                        html:`<div style="font-family: Arial, sans-serif; background-color: #f0f0f0; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; height: 100vh;">

        <div style="background-color: #ffffff; padding: 30px; border-radius: 8px; box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1); width: 100%; max-width: 400px; text-align: center;">
            <h2 style="color: #28a745; font-size: 24px; margin-bottom: 20px;">¡Bienvenido a nuestra plataforma!</h2>
            
            <p style="font-size: 16px; color: #555555; margin-bottom: 20px;">Tu cuenta ha sido creada correctamente. Para activarla, utiliza el siguiente código:</p>

            <div style="background-color: #e3f2fd; padding: 15px; border-radius: 5px; font-size: 18px; font-weight: bold; color: #0d47a1;">
                ${azar}
            </div>
            
            <p style="font-size: 14px; color: #777777; margin-top: 20px;">Si no solicitaste la creación de esta cuenta, por favor ignora este mensaje.</p>

            <a href="${config.urlReal}/activar/${post.email}/${azar}" style="text-decoration: none; color: white; background-color: #28a745; padding: 10px 20px; border-radius: 5px; font-weight: bold; display: inline-block; margin-top: 20px;">Activar mi cuenta</a>
        </div>

    </div>`
                    }

                    transporter.sendMail(mailOptions, (error,  info) =>{
                        if(error){
                            console.log(error)
                        }
                        else{
                            console.log(info)
                        }
                    })

                }
                else{
                    response.json({state:false,mensaje:"Se presento un error al almacenar"})
                }
            })
        }
    })
    
    

}

usuariosController.Guardar                = function(request, response){


    var post = {
        nombre:request.body.nombre,
        email:request.body.email,
        telefono:request.body.telefono,
        password:request.body.password,
        
    }

    if(post.nombre == undefined || post.nombre == null || post.nombre == ""){
        response.json({state:false, mensaje:"El campo nombre es oblgatorio"})
        return false
    }

   
    if(post.email == undefined || post.email == null || post.email == ""){
        response.json({state:false, mensaje:"El campo email es oblgatorio"})
        return false
    }

    if(post.telefono == undefined || post.telefono == null || post.telefono == ""){
        response.json({state:false, mensaje:"El campo telefono es obligatorio"})
        return false
    }

    if(post.password == undefined || post.password == null || post.password == ""){
        response.json({state:false, mensaje:"El campo password es oblgatorio"})
        return false
    }

    post.password = SHA256(post.password + config.secret) 
    
    usuariosModel.ValidarEmail(post,function(respuesta){
        if(respuesta.existe == `Si`){
            response.json({state:false,mensaje:"email ya existe intente con otro"})
        }
        else{
            var azar ="G-" + Math.ceil(Math.random() * (9999 - 1000) + 1000)
            post.codigo = azar

            usuariosModel.Guardar(post, function(respuesta){
                if(respuesta.state ==true){
                    response.json({state:true,mensaje:"Usuario Guardado Correcamente"})
  
                }
                else{
                    response.json({state:false,mensaje:"Se presento un error al almacenar"})
                }
            })
        }
    })
    
    

}

usuariosController.Listar                   = function(request, response){

    usuariosModel.Listar(null,function(respuesta){
        response.json({state:true, datos:respuesta.datos})  
    })
}
usuariosController.ListarId                   = function(request, response){
    
    var post ={
        _id:request.body._id
    }

    if(post._id == undefined || post._id == null || post._id == ""){
        response.json({state:false, mensaje:"El campo _id es oblgatorio"})
        return false
    }

    usuariosModel.ListarId(post,function(respuesta){
        response.json({state:true, datos:respuesta.datos})  
    })
}

usuariosController.Actualizar               = function(request,response){
    var post = {
        _id:request.body._id,
        nombre:request.body.nombre,
        telefono:request.body.telefono,
        rol:request.body.rol,
        estado:request.body.estado,
        
    }

    if(post._id == undefined || post._id == null || post._id == ""){
        response.json({state:false, mensaje:"El campo _id es oblgatorio"})
        return false
    }

    if(post.nombre == undefined || post.nombre == null || post.nombre == ""){
        response.json({state:false, mensaje:"El campo nombre es oblgatorio"})
        return false
    }

    if(post.telefono == undefined || post.telefono == null || post.telefono == ""){
        response.json({state:false, mensaje:"El campo telefono es oblgatorio"})
        return false
    }

    if(post.rol == undefined || post.rol == null || post.rol == ""){
        response.json({state:false, mensaje:"El campo rol es oblgatorio"})
        return false
    }

    if(post.estado == undefined || post.estado == null || post.estado == ""){
        response.json({state:false, mensaje:"El campo estado es oblgatorio"})
        return false
    }
            
    usuariosModel.Actualizar(post, function(respuesta){
        response.json({state:true,mensaje:"Usuario actualizado correctamente"})
        return false
    })
        
}
usuariosController.Eliminar                 = function(request,response){
    var post = {
        _id:request.body._id,
    }

    if(post._id == undefined || post._id == null || post._id == ""){
        response.json({state:false, mensaje:"El campo _id es oblgatorio"})
        return false
    }


    usuariosModel.Eliminar(post, function(respuesta){
        
            response.json({state:true,mensaje:"Usuario Eliminado correctamente"})
            return false 
        
    })
    

}
usuariosController.activar                  = function(request,response){
    var post = {
        email:request.body.email,
        codigo:request.body.codigo
    }

    if(post.email == undefined || post.email == null || post.email == ""){
        response.json({state:false, mensaje:"El campo email es oblgatorio"})
        return false
    }

    if(post.codigo == undefined || post.codigo == null || post.codigo == ""){
        response.json({state:false, mensaje:"El campo codigo es oblgatorio"})
        return false
    }

    usuariosModel.activar(post, function(respuesta){
        response.json(respuesta)
    })


}
usuariosController.solicitarcodigo = function(request, response){
    var post = {
      email:request.body.email,
    }

    if(post.email == undefined || post.email == null || post.email == ""){
        response.json({state:false, mensaje:"El campo email es oblgatorio"})
        return false
    }
    post.codred =  "R-" + Math.ceil(Math.random() * (9999 - 1000) + 1000)
    usuariosModel.CrearCodigo(post, function(respuesta){

        if(respuesta.state ==  false){
            response.json(respuesta)
        }
        else{
            response.json({state:true, mensaje:"Hemos enviado codigo de recuperacion a tu correo electronico"})
            const transporter = nodemailer.createTransport({
                host:config.email.host,
                port:config.email.port,
                secure:false,
                requireTLS:true,
                auth:{
                    user:config.email.user,
                    pass:config.email.pass
                }
            })
            var mailOptions = {
                from:config.email.user,
                to:post.email,
                subject:"Recuperar Password" + post.codred,
                html:`<div style="font-family: Arial, sans-serif; background-color: #f4f4f9; margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; height: 100vh;">
    
                        <div style="background-color: white; padding: 40px; border-radius: 10px; box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1); width: 300px; text-align: center;">
                            <h2 style="color: #4CAF50;">Recuperación de Cuenta</h2>
                            <p style="color: #555;">Este es tu código de recuperación. Utilízalo para restablecer tu contraseña.</p>
    
                            <!-- Muestra el código de recuperación -->
                            <div style="font-size: 24px; font-weight: bold; background-color: #f1f1f1; padding: 10px; border-radius: 5px; margin: 20px 0;">
                                ${post.codred}
                            </div>
    
                            <form action="/restablecer-contraseña" method="POST">
                                <input type="password" name="nueva_contraseña" placeholder="Nueva Contraseña" required style="width: 100%; padding: 10px; margin: 10px 0; border: 1px solid #ccc; border-radius: 5px; box-sizing: border-box;">
                                <button type="submit" style="background-color: #4CAF50; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; width: 100%;">Restablecer Contraseña</button>
                            </form>
    
                            <p style="margin-top: 10px; color: #777; font-size: 14px;">Si no solicitaste un código de recuperación, ignora este mensaje.</p>
                        </div>
    
                    </div>`
            }
    
            transporter.sendMail(mailOptions, (error,  info) =>{
                if(error){
                    console.log(error)
                }
                else{
                    console.log(info)
                }
            })
        }
        
    })
}

module.exports.usuariosController = usuariosController