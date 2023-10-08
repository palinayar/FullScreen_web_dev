import { useRecoilValue } from "recoil";
import { searchQueryAtom } from "../../recoil/atoms/searchAtoms";

const SearchPage = () => {
    /*
    The value will change in realtime, meaning that the searchString will be updated
    everytime the user types a new character.
    */
    const searchString = useRecoilValue(searchQueryAtom);

    return (
        <>
            <h1>search page {}</h1>
            <h2>search string: {searchString}</h2>
        </>
    );
};

export default SearchPage;
