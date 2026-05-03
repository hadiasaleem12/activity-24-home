 function myFunction() {
  document.getElementById("result").innerHTML =
  document.getElementById("one").firstChild.nodeValue;
  document.getElementById("result1").innerHTML =
  document.getElementById("one").childNodes[0].nodeValue;
}