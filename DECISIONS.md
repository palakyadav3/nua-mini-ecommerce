# Architectural Decisions

I chose React Context API for managing the cart because the application has a small amount of global state that needs to be shared across multiple components such as the Navbar, Product Details page, and Cart Drawer. Context API kept the implementation simple without introducing additional dependencies like Redux.

The Fake Store API does not provide product variants such as colors, sizes, stock status, or multiple images. To meet the assignment requirements, I created mock variant data within the Product Details page. This allowed me to demonstrate the required UI states while keeping the product data fetched from the API.

