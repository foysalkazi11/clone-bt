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
import { useSpace } from "context/Space.context";
import { useSpaceGalleries } from "hooks/api/useGallery";

interface LandingPageProps {
  active: string;
}

const LandingPage = ({ active }: LandingPageProps) => {
  const { id: spaceId } = useSpace();
  const { galleries, loading: galleriesLoading } = useSpaceGalleries(spaceId, false);
  const { watch, setValue } = useFormContext<TEvent>();
  const heroImage = watch("heroImage");
  const ogImage = watch("ogImage");
  const logo = watch("logo");
  const heroGradient = watch("heroGradient");
  const eventName = watch("name");
  const tagline = watch("tagline");
  const primaryColor = watch("primaryColor");
  const secondaryColor = watch("secondaryColor");
  const accentColor = watch("accentColor");
  const galleryEnabled = watch("galleryEnabled");
  const galleryId = watch("galleryId");
  const galleryLayout = watch("galleryLayout");
  const galleryAutoplay = watch("galleryAutoplay");
  const galleryBatchSize = watch("galleryBatchSize");
  const galleryRelativeTo = watch("galleryRelativeTo");
  const galleryMobileLayout = watch("galleryMobileLayout");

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

  const compressAndSet = useCallback(
    (file: File, field: "heroImage" | "ogImage" | "logo", maxW: number, maxH: number): void => {
      const img = new Image();
      const url = URL.createObjectURL(file);
      img.onload = () => {
        URL.revokeObjectURL(url);
        let w = img.width;
        let h = img.height;
        if (w > maxW) { h = Math.round(h * (maxW / w)); w = maxW; }
        if (h > maxH) { w = Math.round(w * (maxH / h)); h = maxH; }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.5);
        setValue(field, dataUrl);
      };
      img.src = url;
    },
    [setValue],
  );

  const makeImageHandler = useCallback(
    (field: "heroImage" | "ogImage" | "logo", maxW: number, maxH: number) =>
      (image: File | string | null) => {
        if (!image) { setValue(field, ""); return; }
        if (typeof image === "string") { setValue(field, image); return; }
        compressAndSet(image, field, maxW, maxH);
      },
    [setValue, compressAndSet],
  );

  const handleHeroImageChange = useCallback(makeImageHandler("heroImage", 1280, 600), [makeImageHandler]);
  const handleOgImageChange = useCallback(makeImageHandler("ogImage", 1200, 630), [makeImageHandler]);
  const handleLogoChange = useCallback(makeImageHandler("logo", 512, 512), [makeImageHandler]);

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

        {/* Event Images */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Event Images</h3>
          <p className={styles.section__description}>
            Each image serves a different purpose — banner, social sharing, and identity.
          </p>
          <div className={styles.imageGrid}>
            <div className={styles.imageGrid__item}>
              <div className={styles.imageGrid__label}>Hero Banner</div>
              <div className={styles.imageGrid__hint}>Wide background for the page header</div>
              <ImageUpload
                existingImage={heroImage || null}
                onImageChange={handleHeroImageChange}
                maxSizeMB={5}
              />
            </div>
            <div className={styles.imageGrid__item}>
              <div className={styles.imageGrid__label}>OG Image</div>
              <div className={styles.imageGrid__hint}>Social sharing preview (1200x630)</div>
              <ImageUpload
                existingImage={ogImage || null}
                onImageChange={handleOgImageChange}
                maxSizeMB={3}
              />
            </div>
            <div className={styles.imageGrid__item}>
              <div className={styles.imageGrid__label}>Logo</div>
              <div className={styles.imageGrid__hint}>Event favicon / identity mark</div>
              <ImageUpload
                existingImage={logo || null}
                onImageChange={handleLogoChange}
                maxSizeMB={2}
              />
            </div>
          </div>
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
                  defaultValue={block.title}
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
                defaultValue={block.content}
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

        {/* Photo Gallery */}
        <div className={styles.section}>
          <h3 className={styles.section__title}>Photo Gallery</h3>
          <p className={styles.section__description}>
            Embed a published gallery on this landing page. The gallery renders between sections, not as a tab.
          </p>

          {/* Enable toggle */}
          <label className={styles.section__toggle}>
            <input
              type="checkbox"
              checked={galleryEnabled}
              onChange={(e) => setValue("galleryEnabled", e.target.checked)}
            />
            <span>Include photo gallery on this page</span>
          </label>

          {galleryEnabled && (
            <div className={styles.galleryConfig}>
              {/* Gallery picker */}
              <div className={styles.galleryConfig__field}>
                <label className={styles.section__label}>Gallery</label>
                <select
                  className={styles.galleryConfig__select}
                  value={galleryId}
                  onChange={(e) => setValue("galleryId", e.target.value)}
                  aria-label="Select gallery"
                >
                  <option value="">— Select a published gallery —</option>
                  {galleriesLoading ? (
                    <option disabled>Loading galleries…</option>
                  ) : (
                    galleries.map((g) => (
                      <option key={g._id} value={g._id}>
                        {g.name}
                      </option>
                    ))
                  )}
                </select>
                {galleries.length === 0 && !galleriesLoading && (
                  <p className={styles.section__hint}>
                    No published galleries yet. Publish one from the Photo Album page.
                  </p>
                )}
              </div>

              {/* Display Title */}
              <div className={styles.galleryConfig__field}>
                <Textfield
                  label="Gallery Display Title"
                  name="galleryDisplayTitle"
                  className="mb-2"
                />
                <p className={styles.section__hint}>
                  Public heading shown on the landing page. Leave blank to use the gallery&apos;s internal name.
                </p>
              </div>

              {/* Subtitle */}
              <div className={styles.galleryConfig__field}>
                <Textfield
                  label="Gallery Subtitle"
                  name="gallerySubtitle"
                  className="mb-2"
                />
                <p className={styles.section__hint}>
                  Optional tagline shown below the heading (e.g. &quot;A look back at Reunion 2024&quot;)
                </p>
              </div>

              {/* Position */}
              <div className={styles.galleryConfig__field}>
                <label className={styles.section__label}>Position</label>
                <select
                  className={styles.galleryConfig__select}
                  value={galleryRelativeTo}
                  onChange={(e) => setValue("galleryRelativeTo", e.target.value as "hero" | "content")}
                  aria-label="Gallery position"
                >
                  <option value="hero">After hero section</option>
                  <option value="content">After content tabs</option>
                </select>
              </div>

              {/* Layout */}
              <div className={styles.galleryConfig__field}>
                <label className={styles.section__label}>Display Layout</label>
                <div className={styles.galleryConfig__radioGroup}>
                  {(["grid", "masonry", "carousel"] as const).map((l) => (
                    <label key={l} className={styles.galleryConfig__radioLabel}>
                      <input
                        type="radio"
                        name="galleryLayout"
                        value={l}
                        checked={galleryLayout === l}
                        onChange={() => setValue("galleryLayout", l)}
                      />
                      <span>{l.charAt(0).toUpperCase() + l.slice(1)}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Mobile option */}
              <div className={styles.galleryConfig__field}>
                <label className={styles.section__label}>Mobile option</label>
                <div className={styles.galleryConfig__radioGroup}>
                  {([
                    { value: 'photo-wall', label: 'Photo wall' },
                    { value: 'carousel', label: 'Carousel' },
                  ] as const).map(({ value, label }) => (
                    <label key={value} className={styles.galleryConfig__radioLabel}>
                      <input
                        type="radio"
                        name="galleryMobileLayout"
                        value={value}
                        checked={galleryMobileLayout === value}
                        onChange={() => setValue("galleryMobileLayout", value)}
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Autoplay toggle — always shown */}
              <label className={styles.section__toggle}>
                <input
                  type="checkbox"
                  checked={galleryAutoplay}
                  onChange={(e) => setValue("galleryAutoplay", e.target.checked)}
                />
                <span>
                  {galleryLayout === 'carousel'
                    ? 'Autoplay (slides through photos)'
                    : 'Autoplay (rotates visible photos in batches)'}
                </span>
              </label>

              {/* Grid / Masonry autoplay: batch size + rotation interval */}
              {galleryLayout !== 'carousel' && galleryAutoplay && (
                <div className={styles.galleryConfig__autoplayFields}>
                  <div className={styles.galleryConfig__field}>
                    <label className={styles.section__label}>
                      Photos per batch: {galleryBatchSize}
                    </label>
                    <input
                      type="range"
                      min={3}
                      max={12}
                      step={3}
                      value={galleryBatchSize}
                      onChange={(e) => setValue("galleryBatchSize", Number(e.target.value))}
                      className={styles.galleryConfig__range}
                      aria-label="Photos shown per batch"
                    />
                    <div className={styles.galleryConfig__rangeLabels}>
                      <span>3</span>
                      <span>12</span>
                    </div>
                  </div>
                  <div className={styles.galleryConfig__field}>
                    <label className={styles.section__label}>
                      Rotation interval: {watch("gallerySpeed") / 1000}s
                    </label>
                    <input
                      type="range"
                      min={3000}
                      max={15000}
                      step={1000}
                      value={watch("gallerySpeed")}
                      onChange={(e) => setValue("gallerySpeed", Number(e.target.value))}
                      className={styles.galleryConfig__range}
                      aria-label="Batch rotation interval in milliseconds"
                    />
                    <div className={styles.galleryConfig__rangeLabels}>
                      <span>3s</span>
                      <span>15s</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Carousel autoplay: slide speed + transition */}
              {galleryLayout === 'carousel' && galleryAutoplay && (
                <div className={styles.galleryConfig__autoplayFields}>
                  <div className={styles.galleryConfig__field}>
                    <label className={styles.section__label}>
                      Slide speed: {watch("gallerySpeed") / 1000}s
                    </label>
                    <input
                      type="range"
                      min={1500}
                      max={10000}
                      step={500}
                      value={watch("gallerySpeed")}
                      onChange={(e) => setValue("gallerySpeed", Number(e.target.value))}
                      className={styles.galleryConfig__range}
                      aria-label="Slide speed in milliseconds"
                    />
                    <div className={styles.galleryConfig__rangeLabels}>
                      <span>1.5s</span>
                      <span>10s</span>
                    </div>
                  </div>
                  <div className={styles.galleryConfig__field}>
                    <label className={styles.section__label}>Transition</label>
                    <select
                      className={styles.galleryConfig__select}
                      value={watch("galleryTransition")}
                      onChange={(e) => setValue("galleryTransition", e.target.value as "fade" | "slide" | "none")}
                      aria-label="Slide transition style"
                    >
                      <option value="fade">Fade</option>
                      <option value="slide">Slide</option>
                      <option value="none">None</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </TabContent>
  );
};

export default LandingPage;
