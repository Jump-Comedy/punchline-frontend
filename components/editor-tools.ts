const Embed = require('@editorjs/embed')
import Header from "@editorjs/header";
const SimpleImage = require('@editorjs/simple-image');
const List = require('@editorjs/list')
const Quote = require('@editorjs/quote');
const Table = require('@editorjs/table');
const ImageTool = require('@editorjs/image');
const AnyButton = require('editorjs-button');


export const EDITOR_TOOLS = {
    header: Header,
    embed: Embed,
    simpleImage: SimpleImage,
    AnyButton: {
        class: AnyButton,
        inlineToolbar: false,
        config:{
            css:{
                "btnColor": "btn--gray",
            }
        }
    },
    image: {
        class: ImageTool,
        config: {
            endpoints: {
                byFile: `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/admin/images/upload`, // Your backend file uploader endpoint
                byUrl: `${process.env.NEXT_PUBLIC_MEDUSA_BASE_URL}/admin/images/upload`, // Your endpoint that provides uploading by Url
            }
        }
    },
    quote: Quote,
    table: {
        class: Table,
        inlineToolbar: true,
        config: {
            rows: 2,
            cols: 3,
        },
    },
    list: {
        class: List,
        inlineToolbar: true,
        config: {
            defaultStyle: 'unordered'
        }
    },
};
