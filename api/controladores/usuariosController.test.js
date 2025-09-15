var usuariosController = require("./usuariosController.js").usuariosController

describe("POST usuarios/registrar", () =>{
    let request;
    let response;

    beforeEach(() =>{
        request = { body:{} }
        response = { json: jest.fn() }

    });
  
    test("Debe fallar cuando el campo nombre no esta presente", () =>{
        request.body = {}
        usuariosController.Registrar(request, response)

        expe


    })

})