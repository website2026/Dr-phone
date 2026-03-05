
function sendWhatsApp() {
  var name = document.getElementById("name").value;
  var phone = document.getElementById("phone").value;
  var service = document.getElementById("service").value;
  var brand = document.getElementById("brand").value;
  var message = document.getElementById("message").value;

  var text =
    "Hello Dr.Phone,\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Service: " + service + "\n" +
    "brand: "+brand + "\n"+
    "Notes: " + message;

  var url =
    "https://wa.me/963994664191?text=" + encodeURIComponent(text);

  window.open(url, "_blank");
}
