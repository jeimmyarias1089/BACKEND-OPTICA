var Guardar = function(){
    
    var pnombre = document.getElementById("pnombre").value
    var snombre = document.getElementById("snombre").value
    var papellido = document.getElementById("papellido").value
    var sapellido = document.getElementById("sapellido").value

  if(pnombre == undefined || pnombre == null || pnombre == ""){
    Swal.fire({
      title: "Ouch",
      text: "El primer nombre es oblgatorio",
      icon: "Error"})
    
      return false
  }

  if(papellido == undefined || papellido == null || papellido == ""){
    Swal.fire({
      title: "Ouch",
      text: "El primer apellido es oblgatorio",
      icon: "Error"})
   
    return false
  }
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded");

    const urlencoded = new URLSearchParams();
    urlencoded.append("pnombre", pnombre);
    urlencoded.append("snombre", snombre);
    urlencoded.append("papellido", papellido);
    urlencoded.append("sapellido", sapellido);

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: urlencoded,
      redirect: "follow"
    };

fetch("http://localhost:3000/usuarios/Guardar", requestOptions)
  .then((response) => response.text())
  .then((result) => {
    
    result = JSON.parse(result)
    console.log(result)

    if(result.state == false){
        Swal.fire({
            title: "Ouch",
            text: result.mensaje,
            icon: "Error"
          });
    }
    else{
        Swal.fire({
            title: "Que Bien",
            text: result.mensaje,
            icon: "success"
          });
    }
  })
  .catch((error) => console.error(error));
}