import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
  const [qurey, setQuery] = useState("");
  // use this for navigating to the order page when we hit the enter key after entering the order number
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!qurey) return;
    navigate(`/order/${qurey}`);
    setQuery(""); // Clear the input field after navigating
  }

  return (
    // When We are using the form element after entering the value for search then we hit the enter key then the page will be reloaded and we will lose the state of the application so we have to prevent that by using the onSubmit event and preventDefault method
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Search order number"
        value={qurey}
        onChange={(e) => setQuery(e.target.value)}
        className="w-28w focus:ring-opacity-50 transition:all rounded-full bg-yellow-50 px-4 py-2 text-sm duration-300 placeholder:text-stone-500 focus:ring focus:outline-none sm:w-64 sm:focus:w-72"
      />
    </form>
  );
}

export default SearchOrder;
