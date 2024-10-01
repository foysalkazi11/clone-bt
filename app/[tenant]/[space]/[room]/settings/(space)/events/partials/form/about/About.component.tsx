import NumberField from "@atomic/atoms/Forms/numberfield/NumberField.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import { TabContent } from "@atomic/molecules/Tab/Tabmenu.component";
import DatePicker from "@atomic/atoms/Forms/datepicker/Datepicker.component";

const About = ({ active }: { active: string }) => {
  return (
    <TabContent id="about" value={active} className="ml-50 mr-50">
      <Textfield label="Meetup Name" className="mb-20" name="name" />
      <Textarea label="Description" className="mb-20" name="description" />
      <div className="row">
        <div className="col-6">
          <DatePicker fluid name="createdAtStringType" />
        </div>
        <div className="col-6">
          <NumberField name="duration" />
        </div>
      </div>
    </TabContent>
  );
};

export default About;
