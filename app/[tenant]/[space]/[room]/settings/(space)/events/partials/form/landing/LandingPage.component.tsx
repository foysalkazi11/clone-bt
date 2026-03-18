import React, { useCallback } from "react";
import { useFormContext, useFieldArray } from "react-hook-form";
import { TabContent } from "@atomic/ui/menu/toggle/Tabmenu.component";
import Textfield from "@atomic/atoms/Forms/textfield/Textfield.component";
import Textarea from "@atomic/atoms/Forms/textarea/Textarea.component";
import ImageUpload from "@atomic/organism/Upload/ImageUpload/ImageUpload.component";
import Icon from "@atomic/atoms/Icon/Icon.component";
import { faPlus } from "@fortawesome/pro-light-svg-icons";
import { faTrash, faTimes } from "@fortawesome/pro-solid-svg-icons";
import IconButton from "@atomic/ui/button/icon/IconButton.component";
import { STAT_TOKENS } from "utils/eventConfig";
import { type TEvent, importantInfoDefault } from "../Form.schema";
import styles from "../EventForm.module.scss";

interface LandingPageProps {
  active: string;
}

const LandingPage = ({ active }: LandingPageProps) => {
  const { watch, setValue } = useFormContext<TEvent>();
  const heroImage = watch("heroImage");
  const heroGradient = watch("heroGradient");
  const eventName = watch("name");
  const tagline = watch("tagline");
  const primaryColor = watch("primaryColor");
  const secondaryColor = watch("secondaryColor");
  const accentColor = watch("accentColor");

  const {
    fields: stats,
    update: updateStat,
  } = useFieldArray<TEvent, "stats">({ name: "stats" });

  const {
    fields: infoBlocks,
    append: appendInfo,
    remove: removeInfo,
  } = useFieldArray<TEvent, "importantInfo">({ name: "importantInfo" });

  const {
    fields: includedItems,
    append: appendIncluded,
    remove: removeIncluded,
  } = useFieldArray<TEvent>({ name: "whatsIncluded" as never });

  const compressImage = useCallback(
    (file: File): void => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        const MAX_W = 1280;
        const MAX_H = 600;
        let w = img.width;
        let h = img.height;
        if (w > MAX_W) { h = Math.round(h * (MAX_W / w)); w = MAX_W; }
        if (h > MAX_H) { w = Math.round(w * (MAX_H / h)); h = MAX_H; }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.5);
        setValue("heroImage", dataUrl);
      };
      img.src = url;
    },
    [setValue],
  );

  const handleHeroImageChange = useCallback(
    (image: File | string | null) => {
      if (!image) {
        setValue("heroImage", "");
        return;
      }
      if (typeof image === "string") {
        setValue("heroImage", image);
        return;
      }
      compressImage(image);
    },
    [setValue, compressImage],
  );

  return (
    <TabContent id="landing" value={active}>
      <div className={styles.form}>
        {/* Hero Preview */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Hero Preview</h3>
          <div
            className={`${styles.heroPreview} ${!heroImage ? styles["heroPreview--empty"] : ""}`}
            style={
              heroImage
                ? { backgroundImage: `${heroGradient}, url(${heroImage})` }
                : { background: heroGradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }
            }
          >
            <div className={styles.heroPreview__overlay}>
              <div className={styles.heroPreview__title}>
                {eventName || "Event Name"}
              </div>
              <div className={styles.heroPreview__tagline}>
                {tagline || "Your event tagline here"}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Hero Image</h3>
          <p className={styles.section__description}>
            Upload a background image for the hero banner.
          </p>
          <ImageUpload
            existingImage={heroImage || null}
            onImageChange={handleHeroImageChange}
            maxSizeMB={5}
          />
        </div>

        {/* Theme Colors */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Theme Colors</h3>
          <p className={styles.section__description}>
            Customize the color scheme for your event landing page.
          </p>
          <div className={styles.colorGrid}>
            <div className={styles.colorField}>
              <input
                type="color"
                className={styles.colorField__swatch}
                value={primaryColor}
                onChange={(e) => setValue("primaryColor", e.target.value)}
              />
              <span className={styles.colorField__label}>Primary</span>
            </div>
            <div className={styles.colorField}>
              <input
                type="color"
                className={styles.colorField__swatch}
                value={secondaryColor}
                onChange={(e) => setValue("secondaryColor", e.target.value)}
              />
              <span className={styles.colorField__label}>Secondary</span>
            </div>
            <div className={styles.colorField}>
              <input
                type="color"
                className={styles.colorField__swatch}
                value={accentColor}
                onChange={(e) => setValue("accentColor", e.target.value)}
              />
              <span className={styles.colorField__label}>Accent</span>
            </div>
          </div>
        </div>

        {/* Hero Gradient */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Hero Gradient</h3>
          <p className={styles.section__description}>
            CSS gradient overlay applied on top of the hero image.
          </p>
          <Textarea label="Gradient CSS" name="heroGradient" className="mb-4" />
        </div>

        {/* Stats Bar */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Stats Bar</h3>
          <p className={styles.section__description}>
            Three key stats shown below the hero section. Use dynamic codes in
            the value field to auto-update from event data.
          </p>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={stat.id} className={styles.statField}>
                <div className={styles.statField__row}>
                  <Textfield
                    label={`Stat ${index + 1} Value`}
                    name={`stats.${index}.value`}
                    className="mb-2"
                  />
                  <Textfield
                    label={`Stat ${index + 1} Label`}
                    name={`stats.${index}.label`}
                    className="mb-2"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className={styles.tokenReference}>
            <span className={styles.tokenReference__title}>Dynamic codes:</span>
            <div className={styles.tokenReference__list}>
              {STAT_TOKENS.map((t) => (
                <span
                  key={t.token}
                  className={styles.tokenReference__chip}
                  title={t.description}
                >
                  {t.token}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Important Info */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Important Info Blocks</h3>
          <p className={styles.section__description}>
            Add information blocks that appear on the Overview tab (e.g.,
            parking, dress code, check-in details).
          </p>

          {infoBlocks.map((block, index) => (
            <div key={block.id} className={styles.activityRow}>
              <div className={styles.activityRow__header}>
                <span className={styles.activityRow__time}>
                  Info Block {index + 1}
                </span>
                <IconButton
                  icon={faTrash}
                  size={24}
                  iconSize={12}
                  onClick={() => removeInfo(index)}
                />
              </div>
              <div className={styles.activityRow__grid}>
                <Textfield
                  label="Title"
                  name={`importantInfo.${index}.title`}
                  className="mb-2"
                />
                <div>
                  <label className={styles.section__label}>Background Color</label>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <input
                      type="color"
                      value={watch(`importantInfo.${index}.color`) || "#dbeafe"}
                      onChange={(e) =>
                        setValue(`importantInfo.${index}.color`, e.target.value)
                      }
                      className={styles.colorField__swatch}
                    />
                    <input
                      type="text"
                      value={watch(`importantInfo.${index}.color`) || "#dbeafe"}
                      onChange={(e) =>
                        setValue(`importantInfo.${index}.color`, e.target.value)
                      }
                      style={{ padding: "8px 12px", border: "2px solid #d1d5db", borderRadius: "8px", fontSize: "0.875rem", width: "120px" }}
                      aria-label="Background color hex value"
                    />
                  </div>
                </div>
              </div>
              <Textarea
                label="Content"
                name={`importantInfo.${index}.content`}
                className="mb-2"
              />
            </div>
          ))}

          <button
            type="button"
            className={styles.addButton}
            onClick={() => appendInfo({ ...importantInfoDefault })}
          >
            <Icon icon={faPlus} size={14} /> Add Info Block
          </button>
        </div>

        {/* Misc */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Misc</h3>
          <p className={styles.section__description}>
            Contact details for the footer and items included with registration.
          </p>

          <div className={styles.activityRow__grid}>
            <Textfield label="Contact Email" name="contactEmail" className="mb-2" />
            <Textfield label="Contact Phone" name="contactPhone" className="mb-2" />
          </div>

          <div className="mt-4">
            <label className={styles.section__label}>What&apos;s Included</label>
            <p className={styles.section__description}>
              Items shown on the Overview tab (e.g., meals, swag, activities).
            </p>
            {includedItems.map((field, index) => (
              <div key={field.id} className="flex items-center gap-2 mb-2">
                <Textfield
                  label={`Item ${index + 1}`}
                  name={`whatsIncluded.${index}`}
                  className="flex-1"
                />
                <IconButton
                  icon={faTimes}
                  size={24}
                  iconSize={12}
                  onClick={() => removeIncluded(index)}
                />
              </div>
            ))}
            <button
              type="button"
              className={styles.addButton}
              onClick={() => appendIncluded("" as never)}
            >
              <Icon icon={faPlus} size={14} /> Add Item
            </button>
          </div>
        </div>
      </div>
    </TabContent>
  );
};

export default LandingPage;
