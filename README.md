My expense tracker is a simple web app made for tracking money coming in and going out. It shows the balance right away and saves everything so it stays after you close the browser. I built it with html css and plain javascript for a class project. 

The main part shows total income total expenses and what is left after subtracting them. The form changes depending on if you pick income or expense. For income it asks for source amount and date. Expenses need a category like food or travel plus a description. It checks the fields and gives errors if something is missing or the number is not positive. 

Transactions show up in a list with colors green for money in and red for money out. You can filter to see only one type or delete entries one by one. When the list is empty it just says no transactions yet. Everything uses local storage so nothing gets lost on refresh. It also works okay on phones because of how the layout adjusts. 

The files are split into index html for the page structure style css for the look and script js for all the logic like calculations and saving data. I think the folder setup is pretty basic with a screenshots folder too. To run it you just open the html file or use live server if you have that set up. 

Some parts took longer than expected like getting the form to switch fields without bugs. The filter buttons feel handy once it is working but the validation messages could be clearer maybe. Technologies were kept to what we learned in class so no extra libraries. It seems the responsive bits came together with grid and flexbox though I am not totally sure I used every media query the right way. 

Publishing to github pages was straightforward once the branch was set. The note about ai help was added because we used it for some starting ideas and fixing small issues in the code.
