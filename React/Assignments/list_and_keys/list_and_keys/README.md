
Task 1: Rendering a List of Names
 Create a functional component called NameList.
 Inside it, define an array of names:
 Use the .map() function to render a list of names inside an unordered list (&lt;ul&gt;).
 Ensure each list item has a unique key.


Task 2: Displaying an Array of Objects
 Modify NameList to display an array of user objects, each having id, name, and
age.
 Render this list inside a &lt;table&gt; with columns: ID, Name, Age.
 Use keys correctly for each row.


Task 3: Removing an Item from a List
 Add a button next to each user&#39;s name to remove that user from the list.
 When the button is clicked, the selected user should be removed from the UI
dynamically.


Task 4: Adding a New User
 Implement an input field and a button to allow users to add a new name to the
list.
 The new user should appear dynamically in the list.
 Ensure every newly added user gets a unique id.
Task 5: Implement conditional rendering
If the list is empty, display: &quot;No users available&quot; instead of the list.
Otherwise, show the user list.
