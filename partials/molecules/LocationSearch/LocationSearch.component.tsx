import { useMediaQuery } from "hooks/interface/useMediaQuery";
import BottomDrawer from "../BottomDrawer/BottomDrawer.component";
import admin1 from "../../../node_modules/cities.json/admin1.json";
import ShowSuggestion from "@atomic/molecules/SuggestionWithInput/ShowSuggestionWithInput.component";

const cities: CityInfoType[] = require("cities.json");

export type TDropdownListObj = {
  label: string;
  value: string;
  [key: string]: string;
};

export type CityInfoType = {
  name: string;
  lat: string;
  lng: string;
  country: string;
  admin1: string;
  admin2: string;
};

type LocationSearchProps = {
  showLocationSuggestionsBox: boolean;
  setShowLocationSuggestionsBox: (state: boolean) => void;
  handleLocationSelect: (value: TDropdownListObj) => void;
};
const adminOneObj: any = {};
admin1.forEach((code) => {
  adminOneObj[code.code] = code.name;
});

const optionsListForCities = cities.map((city) => {
  const label = `${city.name}, ${adminOneObj[`${city.country}.${city.admin1}`] || ""} ${city.country}`;
  return {
    label,
    value: JSON.stringify(city),
  };
});

const LocationSearch = ({
  showLocationSuggestionsBox,
  setShowLocationSuggestionsBox,
  handleLocationSelect,
}: LocationSearchProps) => {
  const isMd = useMediaQuery("md");
  const onClose = () => setShowLocationSuggestionsBox(false);
  if (showLocationSuggestionsBox && isMd) {
    return (
      <BottomDrawer
        open={showLocationSuggestionsBox}
        onClose={onClose}
        onRelease={onClose}
      >
        <ShowSuggestion
          list={optionsListForCities}
          handleClickList={handleLocationSelect}
          placeholder="Search City"
          closeSuggestionBox={onClose}
          // ref={timezoneRef}
          virtualized
        />
      </BottomDrawer>
    );
  }

  return showLocationSuggestionsBox ? (
    <ShowSuggestion
      list={optionsListForCities}
      handleClickList={handleLocationSelect}
      style={{
        position: "absolute",
        top: "2.8125rem",
      }}
      placeholder="Search City"
      closeSuggestionBox={() => setShowLocationSuggestionsBox(false)}
      // ref={timezoneRef}
      virtualized
    />
  ) : null;
};

export default LocationSearch;
