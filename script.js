// Animation Moving
  AOS.init({
    duration: 1000,
    once: false,
    mirror: true
  });
// book go to section 
  function book() {
    let book = document.getElementById("book");
    
    book.scrollIntoView({
      behavior:"smooth"
    })
  }
// sold
  function sold() {
    window.alert('Your Order has been plced ✅')
  }