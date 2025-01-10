import Button from "@atomic/atoms/Button/Button.component";
import GeneralTextFieldComponent from "@atomic/atoms/Forms/textfield/generalTextfield/GeneralTextField.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Spinner from "@atomic/atoms/Spinner/Spinner.component";
import LocationSearch, {
  CityInfoType,
  TDropdownListObj,
} from "@atomic/molecules/LocationSearch/LocationSearch.component";
import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";
import { faAngleDown } from "@fortawesome/pro-light-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import IntlTelInputField from "@atomic/atoms/Forms/textfield/phoneNumber/IntlTelInputField.component";

import React, { useState } from "react";

import styles from "../page.module.scss";
import loading from "app/[tenant]/[space]/[room]/@center/(streams)/apps/notion/loading";
import { useMediaQuery } from "hooks/interface/useMediaQuery";
import { useFormContext } from "react-hook-form";
import getGeoTimeZone from "utils/date/geotimezone";
import { TUser } from "../page";

interface AboutProps {
  tabValue: string;
  loading: boolean;
  aboutRef: React.RefObject<HTMLDivElement>;
}
const AboutTab = (props: AboutProps) => {
  const { tabValue, loading, aboutRef } = props;
  const [showLocationSuggestionsBox, setShowLocationSuggestionsBox] =
    useState(false);
  const { handleSubmit, setValue } = useFormContext<TUser>();
  const isMd = useMediaQuery("md");
  const [isValidPhoneNumber, setIsValidPhoneNumber] = useState<null | boolean>(
    null,
  );
  const [phoneNumber, setPhoneNumber] = useState<string | null>(null);

  const handleLocationSelect = async (value: TDropdownListObj) => {
    setValue("location", value.label);
    setShowLocationSuggestionsBox(false);

    const city: CityInfoType = JSON.parse(value.value);
    const longitude = parseFloat(city.lng);
    const latitude = parseFloat(city.lat);
    const timeZoneData = await getGeoTimeZone(longitude, latitude);
    setValue("timeZone", JSON.stringify(timeZoneData));
  };

  return (
    <TabContent id="About" value={tabValue} className="mt-50">
      <div
        className={styles.userAboutContainer}
        // onSubmit={handleSubmit(onSubmit)}
      >
        <div className="">
          <Textfield label="First Name" name="firstName" />
        </div>
        <div className="">
          <Textfield label="Last Name" name="lastName" />
        </div>
        <div className="">
          <Textfield label="Display Name" name="displayName" />
        </div>
        <div className="">
          {/* <PhoneNumberWithCountryCodeTextfield
          variant="primary"
          label="Phone Number"
          handleSuggestionClick={handleSelectCounterCode}
          phoneNumberInputName="phoneNumber"
          countryCodeInputName="countryCode"
          isMobile={isMd}
        /> */}
          <IntlTelInputField
            // setNumber={setPhoneNumber}
            // setIsValid={setIsValidPhoneNumber}
            ref={aboutRef}
          />
          {/* <Textfield label="Phone Number" name="phoneNumber" /> */}
        </div>
        <div className="">
          <Textfield label="Email" name="email" type="email" readOnly />
        </div>
        <div className="" style={{ position: "relative" }}>
          <GeneralTextFieldComponent
            onClick={() => setShowLocationSuggestionsBox((pre) => !pre)}
            type="text"
            name="location"
            readOnly
            icon={<FontAwesomeIcon icon={faAngleDown} size="sm" />}
            placeholder="Select location"
            // label="Location"
          />

          <LocationSearch
            setShowLocationSuggestionsBox={setShowLocationSuggestionsBox}
            showLocationSuggestionsBox={showLocationSuggestionsBox}
            handleLocationSelect={handleLocationSelect}
          />
        </div>
        <div className="">
          <Textfield label="Title" name="title" type="text" />
        </div>

        <fieldset className="flex jc-center">
          <Button
            variant="contained"
            color="secondary"
            type="submit"
            className={styles.profile__submit}
          >
            {loading ? <Spinner /> : "Update"}
          </Button>
        </fieldset>
      </div>
    </TabContent>
  );
};

export default AboutTab;
