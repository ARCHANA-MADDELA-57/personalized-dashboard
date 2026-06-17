import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "../redux/slices/searchSlice";

function SearchBar() {
  const [value, setValue] = useState("");

  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setQuery(value));
    }, 500);

    return () => clearTimeout(timer);
  }, [value, dispatch]);

  return (
    <input
      type="text"
      placeholder="Search news or shows..."
      value={value}
      onChange={(e) =>
        setValue(e.target.value)
      }
      className="w-full p-3 border rounded-lg mb-6"
    />
  );
}

export default SearchBar;