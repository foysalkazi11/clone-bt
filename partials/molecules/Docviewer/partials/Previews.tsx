import React, { Fragment, useCallback, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { useQuery } from "@apollo/client";
import { GET_SHELF_THUMBNAILS } from "@graphql/shelf.graphql";
import { useParams } from "next/navigation";

import styles from "../Viewer.module.scss";
import Icon from "@atomic/atoms/Icon/Icon.component";
import {
  faChevronDown,
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/pro-regular-svg-icons";
import useShelfPreviews from "../hooks/useShelfPreviews";
import Link from "next/link";
import useNavigation from "hooks/useNavigation";
import routes from "routes";

const Thumbnails = () => {
  const navigate = useNavigation();

  const [isRolling, setIsRolling] = useState(false);
  const [showPreviews, setShowPreviews] = useState(false);
  const params = useParams<
    Params & { archiveId: string; mediaId: string; shelfId: string }
  >();

  const { data, loading, fetchMore } = useQuery(GET_SHELF_THUMBNAILS, {
    variables: {
      input: {
        archiveIds:
          params.space === "home" ? [] : [params?.archiveId || params?.shelfId],
        mediaId: params.mediaId,
        limit: 10,
        nextToken: "",
        prevToken: "",
      },
    },
  });

  // console.log({ data: data?.getAllMediaWithPointer });

  const [emblaRef, emblaApi] = useEmblaCarousel({
    dragFree: true,
    slidesToScroll: 1,
    startIndex: 2,
  });
  const { goNext, goPrev } = useShelfPreviews();

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // const onFetchMore = React.useCallback(async () => {
  //   if (loading || !data) return;
  //   const hasMoreData = data.getAllMediaWithPointer.nextToken !== "";
  //   if (data.getAllMediaWithPointer && hasMoreData) {
  //     const moreDate = await fetchMore({
  //       variables: {
  //         nextToken: data.getAllMediaWithPointer.nextToken,
  //       },
  //     });
  //   }
  // }, [data, fetchMore, loading]);

  // This is the key part - monitor scroll progress and fetch more data when needed
  // React.useEffect(() => {
  //   if (!emblaApi) return;

  //   const onScroll = () => {
  //     // Get the current index and the total number of slides
  //     const currentIndex = emblaApi.selectedScrollSnap();
  //     const totalSlides = emblaApi.slideNodes().length;

  //     // If we're approaching the end (e.g., within 3 slides of the end)
  //     // Adjust this threshold based on your needs
  //     if (totalSlides - currentIndex <= 3) {

  //       onFetchMore();
  //     }
  //   };

  //   // Subscribe to scroll events
  //   emblaApi.on("scroll", onScroll);

  //   // Clean up
  //   return () => {
  //     emblaApi.off("scroll", onScroll);
  //   };
  // }, [emblaApi, onFetchMore]);

  return (
    <Fragment>
      <button
        className={`absolute top-1/2 -translate-y-1/2  bg-gray-200 rounded-full overflow-hidden transition-all duration-300 ${styles.viewer__navigate_left} z-10`}
        onClick={goPrev}
      >
        <Icon
          icon={faChevronLeft}
          size={24}
          className="absolute right-8 top-1/2 -translate-y-1/2"
        />
      </button>
      <button
        className={`absolute top-1/2 -translate-y-1/2 bg-gray-200 rounded-full overflow-hidden transition-all duration-300 ${styles.viewer__navigate_right} z-10`}
        onClick={goNext}
      >
        <Icon
          icon={faChevronRight}
          size={24}
          className="absolute left-8 top-1/2 -translate-y-1/2"
        />
      </button>
      <div
        style={{
          transform: showPreviews
            ? "translateY(0)"
            : isRolling
              ? "translateY(8rem)"
              : "",
        }}
        className={`absolute h-32 w-full z-30 ${styles.viewer__previews} transition-all`}
      >
        <button
          className={`absolute ${showPreviews ? "-top-5 hover:-top-16" : "-top-16"} left-1/2 -translate-x-1/2 bg-gray-200 rounded-full overflow-hidden transition-all duration-300 h-32 w-32`}
          onClick={() => {
            setShowPreviews((prev) => !prev);
          }}
          onMouseEnter={() => {
            setIsRolling(true);
          }}
          onMouseLeave={() => {
            setIsRolling(false);
          }}
        >
          <Icon
            icon={faChevronDown}
            size={24}
            className="absolute top-8 left-1/2 -translate-x-1/2"
          />
        </button>
        <div className="relative z-100 w-full h-full flex items-center bg-gray-50">
          <button
            className="w-6 hover:bg-gray-300 flex items-center justify-center"
            onClick={scrollPrev}
          >
            <Icon icon={faChevronLeft} size={20} />
          </button>
          <div className={styles.thumbnails} ref={emblaRef}>
            <div className={styles.thumbnails__container}>
              {data?.getAllMediaWithPointer.medias?.map((media) => (
                <Link
                  shallow
                  href={navigate.toSpace({
                    keepContext: true,
                    page: routes.library.shelves,
                    extension: [media.shelfVersion?._id!, "media", media._id],
                  })}
                  className={`${styles.thumbnails__item} relative border-4 ${params.mediaId === media._id ? "border-primary" : "border-transparent"}`}
                  key={media._id}
                >
                  <img
                    src={
                      media.mediaInfo?.customThumbnail! ||
                      media.mediaInfo?.thumbnail! ||
                      media.mediaInfo?.image! ||
                      "/assets/images/placeholder/view.png"
                    }
                    alt="thumbnail"
                    className="h-28 w-full object-cover"
                  />
                  <h6 className="line-clamp-1 text-sm  bg-opacity-50 bg-black text-white absolute bottom-0 left-0 w-full p-1">
                    {media.mediaInfo?.name}
                  </h6>
                </Link>
              ))}
            </div>
          </div>
          <button
            className="w-6 hover:bg-gray-300 flex items-center justify-center"
            onClick={scrollNext}
          >
            <Icon icon={faChevronRight} size={20} />
          </button>
        </div>
      </div>
      {/* {showPreviews && (
        <div
          className={`w-full absolute bottom-0 ${styles.viewer__thumbnails}`}
        >
          <button
            className={`absolute left-1/2 -translate-x-1/2  bg-red-300 rounded-full overflow-hidden transition-all duration-300 ${styles.viewer__navigate_bottom} z-10 top-0`}
            onClick={goNext}
          >
            <Icon
              icon={faChevronDown}
              size={24}
              className="absolute left-2 top-1/2 -translate-y-1/2"
            />
          </button>
          <section className="flex bg-gray-100 w-full">
            <button
              className="w-6 hover:bg-gray-300 flex items-center justify-center"
              onClick={scrollPrev}
            >
              <Icon icon={faChevronLeft} size={20} />
            </button>
            <div className={styles.thumbnails} ref={emblaRef}>
              <div className={styles.thumbnails__container}>
                {data?.getAllMediaWithPointer.medias?.map((media) => (
                  <Link
                    href={navigate.toSpace({
                      keepContext: true,
                      page: routes.library.shelves,
                      extension: [media.shelfVersion?._id!, "media", media._id],
                    })}
                    className={`${styles.thumbnails__item} relative border-4 ${params.mediaId === media._id ? "border-primary" : "border-transparent"}`}
                    key={media._id}
                  >
                    <img
                      src={media.mediaInfo?.image}
                      alt="thumbnail"
                      className="h-28 w-full object-cover"
                    />
                    <h6 className="line-clamp-1 text-sm  bg-opacity-50 bg-black text-white absolute bottom-0 left-0 w-full p-1">
                      {media.mediaInfo?.name}
                    </h6>
                  </Link>
                ))}
              </div>
            </div>
            <button
              className="w-6 hover:bg-gray-300 flex items-center justify-center"
              onClick={scrollNext}
            >
              <Icon icon={faChevronRight} size={20} />
            </button>
          </section>
        </div>
      )}
      <button
        className={`absolute left-1/2 -translate-x-1/2 bg-gray-300 rounded-full overflow-hidden transition-all duration-300 ${styles.viewer__navigate_bottom} z-10`}
        onClick={() => {
          setShowPreviews(true);
        }}
      >
        <Icon
          icon={faChevronDown}
          size={24}
          className="absolute top-8 left-1/2 -translate-x-1/2"
        />
      </button> */}
    </Fragment>
  );
};

export default Thumbnails;
