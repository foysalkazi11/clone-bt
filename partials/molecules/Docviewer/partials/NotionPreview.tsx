"use client";
import { Fragment } from "react";
import { NotionRenderer } from "react-notion-x";
import Link from "next/link";
import 'react-notion-x/src/styles.css'
import 'prismjs/themes/prism-tomorrow.css'
import 'katex/dist/katex.min.css'

interface PreviewProps {
    blocks: any;
    loading: boolean;
}

export const NotionPreview = (props: PreviewProps) => {
    const { blocks, loading } = props;

    return (
        <Fragment>
            <div style={{ maxHeight: '100vh', overflowY: 'auto', width: '98%' }}>
                <NotionRenderer
                    recordMap={blocks}
                    fullPage={true}
                    darkMode={false}
                    // mapPageUrl={(pageId: string) =>
                    //   navigation.toSpace({
                    //     page: routes.library.apps,
                    //     extension: ["notion"],
                    //     queryParams: { workspace, page: pageId },
                    //   })
                    // }
                    components={{
                        nextLink: Link,
                    }}
                />
            </div>
        </Fragment>
    );
};

