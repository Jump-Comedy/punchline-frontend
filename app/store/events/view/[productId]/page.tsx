import React from 'react'
import {productTransformer} from "../../../../../transformers/getProduct";
import ProductDetail from "../../../../../components/product-detail";
import {get} from "../../../../../utils/fetch";
import {Metadata} from "next";
import {Product} from "../../../../../models/models";


export default async function Page( {params}: any) {
    const product = await getData(params.productId)
    return <ProductDetail product={product}/>
}

async function getData(productId: string): Promise<Product> {
    console.log("getting data")
    let json
    /*
    if (productId === 'prod_01GQWWY8N55KK8J9VD8S6FZXKK') {
        json = JSON.parse(`{
    "id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
    "created_at": "2023-01-28T19:16:19.742Z",
    "updated_at": "2023-04-28T21:14:06.178Z",
    "deleted_at": null,
    "title": "Better Times",
    "subtitle": null,
    "description": "Better Times Ahead at Good Robot Brewing Co. with Better Times Comedy. \\nEvery Thursday we aim to bring the best of the Halifax comedy scene and beyond, from seasoned pros to up-and-comers. \\n\\nArrive early to enjoy $5 pints during the Ha Ha Happy Hour (7-8pm), delicious food courtesy of the Good Robot kitchen, good tunes, and a few more surprises. Show up before 7:30 to be entered in our Better Times Raffle, sponsored by Strange Adventures & Taz Records!\\nShow starts at 8!",
    "handle": "DNhVU",
    "is_giftcard": false,
    "status": "published",
    "thumbnail": "https://mycomedytickets.nyc3.digitaloceanspaces.com/mycomedytickets/E95E6BE8-8140-453A-9AA7-29690379EEEF-1682716445304.jpeg",
    "profile_id": "sp_01GQNQVB2NJNCAB81RCDVA21W4",
    "weight": null,
    "length": null,
    "height": null,
    "width": null,
    "hs_code": null,
    "origin_country": null,
    "mid_code": null,
    "material": null,
    "collection_id": null,
    "type_id": null,
    "discountable": true,
    "external_id": null,
    "metadata": null,
    "serviceFeeValue": 100,
    "venueArrangement": {
        "id": "venue_arrangement_01GQWWS1QMHHZ371BVH7MWAB7V",
        "created_at": "2023-01-28T19:13:28.820Z",
        "updated_at": "2023-01-28T19:13:28.820Z",
        "deleted_at": null,
        "name": "General Arrangement",
        "venue": {
            "id": "venue_01GQWWS1Q9R6H86TB07P5PZEA2",
            "created_at": "2023-01-28T19:13:28.809Z",
            "updated_at": "2023-05-09T04:04:30.973Z",
            "deleted_at": null,
            "name": "Good Robot",
            "address": "2736 Robie St",
            "province": "NS",
            "postalCode": "B3K4P2",
            "country": "CA",
            "phone": "(902) 446-1692",
            "slug": "goodrobot",
            "thumbnail": "https://mycomedytickets.nyc3.digitaloceanspaces.com/mycomedytickets/good-robot-1682955344951.jpg",
            "timezone": "America/Halifax",
            "ticketStrategy": null,
            "instagramProfile": "goodrobotbrew",
            "twitterProfile": null,
            "tiktokProfile": null,
            "analyticsCode": null,
            "city": {
                "id": "city_halifax",
                "created_at": "2023-05-01T00:09:24.159Z",
                "updated_at": "2023-05-01T16:01:35.260Z",
                "deleted_at": null,
                "name": "Halifax",
                "slug": "halifax",
                "thumbnail": "https://mycomedytickets.nyc3.digitaloceanspaces.com/mycomedytickets/halifax-1682952821523.jpg"
            }
        }
    },
    "options": [
        {
            "id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
            "created_at": "2023-01-28T19:16:19.742Z",
            "updated_at": "2023-01-28T19:16:19.742Z",
            "deleted_at": null,
            "title": "Showtime",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "metadata": null
        }
    ],
    "createdBy": {
        "id": "usr_01GRKTNY0SW9AJ61N08PM384BF",
        "created_at": "2023-02-06T16:59:21.497Z",
        "updated_at": "2023-04-06T20:34:08.104Z",
        "deleted_at": null,
        "role": "member",
        "email": "crjhenderson@gmail.com",
        "first_name": "Corey",
        "last_name": "Henderson",
        "api_token": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjlKbThTUDF3VGlnb0M0dHNETlZpRiJ9.eyJodHRwczovL215Y29tZWR5dGlja2V0cy5jb20vcm9sZXMiOlsib3JnYW5pemVyIl0sImdpdmVuX25hbWUiOiJDb3JleSIsImZhbWlseV9uYW1lIjoiSGVuZGVyc29uIiwibmlja25hbWUiOiJjcmpoZW5kZXJzb24iLCJuYW1lIjoiQ29yZXkgSGVuZGVyc29uIiwicGljdHVyZSI6Imh0dHBzOi8vbGgzLmdvb2dsZXVzZXJjb250ZW50LmNvbS9hL0FHTm15eGFQZTl0dl9KSmVTbVVOU3hPOFE0RDlrN2FzMXJsM3lELTF6SDR1PXM5Ni1jIiwibG9jYWxlIjoiZW4tR0IiLCJ1cGRhdGVkX2F0IjoiMjAyMy0wNC0wNlQwMToyNjoyNy42MjRaIiwiZW1haWwiOiJjcmpoZW5kZXJzb25AZ21haWwuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsImlzcyI6Imh0dHBzOi8vbG9naW4ubXljb21lZHl0aWNrZXRzLmNvbS8iLCJhdWQiOiJFS1F3QXVsbGRrZnkxRXdBR2dLQk9DUGU5MlhWYVZiViIsImlhdCI6MTY4MDgxMzI0NywiZXhwIjoxNjgwODQ5MjQ3LCJzdWIiOiJnb29nbGUtb2F1dGgyfDEwMDY3ODI5ODAyODA5MzI0NzM5NyIsInNpZCI6InFxUjNhSVVJNENXRExub1R3QXUzSG1UdVhFWm11VF9KIiwibm9uY2UiOiJici15bWI1VHVhcTdNQi1JRHNzZXh1WGpTTHJib05oTWxlVk9KVkZSWlNnIn0.nsyfVsVIic_VXGPdtUewGSRqu-xphXWKdPvfwq0CgaZOZi5yjLQFkG5vi13iPcUFFQ376iCX6PtiX4gZDI5wIl-iA2voR1-e_ItCz4RMZanA-BXFGheoMseEFOjasg6CAjO43lifs_6FEqqZRzi2MhqX2ScZG5fmtOmKFGQP8Jbda4ArXBXpYYvG707H09dj3RNm__xEyGAFkwlUKz2oSwwwChjymKqFtVot_IQr12rm_lPlM8WymwRAC9MSreca3jPrBHmc72N1gTdobkq8hUrppHeP7veq4hrFyr43xw7H_jmp0b7IHSWL3OxdiucjX1hqrm1UHPX7qwspZhIkkA",
        "metadata": {
            "profile": {
                "aud": "EKQwAulldkfy1EwAGgKBOCPe92XVaVbV",
                "exp": 1680849247,
                "iat": 1680813247,
                "iss": "https://login.mycomedytickets.com/",
                "sid": "qqR3aIUI4CWDLnoTwAu3HmTuXEZmuT_J",
                "sub": "google-oauth2|100678298028093247397",
                "name": "Corey Henderson",
                "email": "crjhenderson@gmail.com",
                "nonce": "br-ymb5Tuaq7MB-IDssexuXjSLrboNhMleVOJVFRZSg",
                "locale": "en-GB",
                "picture": "https://lh3.googleusercontent.com/a/AGNmyxaPe9tv_JJeSmUNSxO8Q4D9k7as1rl3yD-1zH4u=s96-c",
                "nickname": "crjhenderson",
                "given_name": "Corey",
                "updated_at": "2023-04-06T01:26:27.624Z",
                "family_name": "Henderson",
                "email_verified": true,
                "https://mycomedytickets.com/roles": [
                    "organizer"
                ]
            },
            "authProvider": "auth0.admin.medusa-auth-plugin",
            "paymentAccount": {
                "id": "acct_1MdC42E2p2yC6nUN",
                "type": "express",
                "email": "crjhenderson@gmail.com",
                "object": "account",
                "country": "CA",
                "created": 1676809943,
                "metadata": {},
                "settings": {
                    "payouts": {
                        "schedule": {
                            "interval": "daily",
                            "delay_days": 7
                        },
                        "statement_descriptor": null,
                        "debit_negative_balances": true
                    },
                    "branding": {
                        "icon": null,
                        "logo": null,
                        "primary_color": null,
                        "secondary_color": null
                    },
                    "payments": {
                        "statement_descriptor": null,
                        "statement_descriptor_kana": null,
                        "statement_descriptor_kanji": null
                    },
                    "dashboard": {
                        "timezone": "Etc/UTC",
                        "display_name": "My Comedy Tickets"
                    },
                    "card_issuing": {
                        "tos_acceptance": {
                            "ip": null,
                            "date": null
                        }
                    },
                    "card_payments": {
                        "decline_on": {
                            "avs_failure": false,
                            "cvc_failure": false
                        },
                        "statement_descriptor_prefix": null,
                        "statement_descriptor_prefix_kana": null,
                        "statement_descriptor_prefix_kanji": null
                    },
                    "bacs_debit_payments": {},
                    "sepa_debit_payments": {}
                },
                "login_links": {
                    "url": "/v1/accounts/acct_1MdC42E2p2yC6nUN/login_links",
                    "data": [],
                    "object": "list",
                    "has_more": false,
                    "total_count": 0
                },
                "capabilities": {
                    "transfers": "active",
                    "card_payments": "active"
                },
                "requirements": {
                    "errors": [],
                    "past_due": [],
                    "alternatives": [],
                    "currently_due": [],
                    "eventually_due": [],
                    "disabled_reason": null,
                    "current_deadline": null,
                    "pending_verification": []
                },
                "tos_acceptance": {
                    "date": 1676810291
                },
                "charges_enabled": true,
                "payouts_enabled": true,
                "business_profile": {
                    "mcc": "7922",
                    "url": null,
                    "name": null,
                    "support_url": null,
                    "support_email": null,
                    "support_phone": null,
                    "support_address": null
                },
                "default_currency": "cad",
                "details_submitted": true,
                "external_accounts": {
                    "url": "/v1/accounts/acct_1MdC42E2p2yC6nUN/external_accounts",
                    "data": [
                        {
                            "id": "ba_1MdC9FE2p2yC6nUNVEXKgP8C",
                            "last4": "8313",
                            "object": "bank_account",
                            "status": "new",
                            "account": "acct_1MdC42E2p2yC6nUN",
                            "country": "CA",
                            "currency": "cad",
                            "metadata": {},
                            "bank_name": "BANK OF MONTREAL",
                            "fingerprint": "W20ANg1r77yk6rYV",
                            "account_type": null,
                            "requirements": {
                                "errors": [],
                                "past_due": [],
                                "currently_due": [],
                                "pending_verification": []
                            },
                            "routing_number": "27543-001",
                            "account_holder_name": null,
                            "account_holder_type": null,
                            "future_requirements": {
                                "errors": [],
                                "past_due": [],
                                "currently_due": [],
                                "pending_verification": []
                            },
                            "default_for_currency": true,
                            "available_payout_methods": [
                                "standard"
                            ]
                        }
                    ],
                    "object": "list",
                    "has_more": false,
                    "total_count": 1
                },
                "future_requirements": {
                    "errors": [],
                    "past_due": [],
                    "alternatives": [],
                    "currently_due": [],
                    "eventually_due": [],
                    "disabled_reason": null,
                    "current_deadline": null,
                    "pending_verification": []
                }
            }
        }
    },
    "variants": [
        {
            "id": "variant_01GRHW2FPZ5FE1F5R409092G7J",
            "created_at": "2023-02-05T22:45:12.507Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 0,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GRHW2FQ14RZGQN6QAXSCKDRQ",
                    "created_at": "2023-02-05T22:45:12.507Z",
                    "updated_at": "2023-02-05T22:45:12.507Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GRHW2FPZ5FE1F5R409092G7J",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GRHW2FQ0MXWZR2BYQV3DRJTN",
                    "created_at": "2023-02-05T22:45:12.507Z",
                    "updated_at": "2023-02-24T06:35:19.843Z",
                    "deleted_at": null,
                    "value": "2023-02-09T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GRHW2FPZ5FE1F5R409092G7J",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GRW7THGE0Q0YBP2B2Q56BVBT",
            "created_at": "2023-02-09T23:22:59.446Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 1,
            "inventory_quantity": 12,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GRW7THGH5NKCT2YRK2EKM4V6",
                    "created_at": "2023-02-09T23:22:59.446Z",
                    "updated_at": "2023-02-09T23:22:59.446Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GRW7THGE0Q0YBP2B2Q56BVBT",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GRW7THGEE89TAGZEH8A7MY9S",
                    "created_at": "2023-02-09T23:22:59.446Z",
                    "updated_at": "2023-02-28T02:11:41.021Z",
                    "deleted_at": null,
                    "value": "2023-02-16T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GRW7THGE0Q0YBP2B2Q56BVBT",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GSF0C67YTQ0SY97MSE8NFCW4",
            "created_at": "2023-02-17T06:18:23.322Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 2,
            "inventory_quantity": 11,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GSF0C681GJE1Y74B5PWMSG0C",
                    "created_at": "2023-02-17T06:18:23.322Z",
                    "updated_at": "2023-02-17T06:18:23.322Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GSF0C67YTQ0SY97MSE8NFCW4",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GSF0C67Y3TB6XH36FH9V7F48",
                    "created_at": "2023-02-17T06:18:23.322Z",
                    "updated_at": "2023-02-24T06:35:19.843Z",
                    "deleted_at": null,
                    "value": "2023-02-23T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GSF0C67YTQ0SY97MSE8NFCW4",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GT11P9917SBJNMC0X4G8TYDC",
            "created_at": "2023-02-24T06:27:42.460Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 3,
            "inventory_quantity": 9,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GT11P9944E3KCDHB47EZZKA3",
                    "created_at": "2023-02-24T06:27:42.460Z",
                    "updated_at": "2023-02-24T06:27:42.460Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GT11P9917SBJNMC0X4G8TYDC",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GT11P991K6GHYER2FGY0S1JN",
                    "created_at": "2023-02-24T06:27:42.460Z",
                    "updated_at": "2023-02-24T06:27:42.460Z",
                    "deleted_at": null,
                    "value": "2023-03-02T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GT11P9917SBJNMC0X4G8TYDC",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GTJEZYHBA667415JNRJWHVWR",
            "created_at": "2023-03-03T00:47:15.833Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 4,
            "inventory_quantity": 23,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GTJEZYHXHJQ1BMCF2TVX566J",
                    "created_at": "2023-03-03T00:47:15.833Z",
                    "updated_at": "2023-03-03T00:47:15.833Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GTJEZYHBA667415JNRJWHVWR",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GTJEZYHDNJSAA8XXRJW3MM8S",
                    "created_at": "2023-03-03T00:47:15.833Z",
                    "updated_at": "2023-03-03T00:47:15.833Z",
                    "deleted_at": null,
                    "value": "2023-03-09T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GTJEZYHBA667415JNRJWHVWR",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GV4TC3978RP6M9RRVAG9H4A2",
            "created_at": "2023-03-10T03:52:27.943Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 5,
            "inventory_quantity": 0,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GV4TC39P0KM2HRZ5J3VMJ9YG",
                    "created_at": "2023-03-10T03:52:27.943Z",
                    "updated_at": "2023-03-10T03:52:27.943Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GV4TC3978RP6M9RRVAG9H4A2",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GV4TC398W4AXMTTKMRD383JP",
                    "created_at": "2023-03-10T03:52:27.943Z",
                    "updated_at": "2023-03-10T03:52:27.943Z",
                    "deleted_at": null,
                    "value": "2023-03-16T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GV4TC3978RP6M9RRVAG9H4A2",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GVQQ0NBCPFEK7X3AG08SPCQA",
            "created_at": "2023-03-17T11:59:21.726Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 11,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GVQQ0NBDBETPPHQZRX3MERKG",
                    "created_at": "2023-03-17T11:59:21.726Z",
                    "updated_at": "2023-03-17T11:59:21.726Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GVQQ0NBCPFEK7X3AG08SPCQA",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GVQQ0NBEF09G3WXHE3AWTXQM",
                    "created_at": "2023-03-17T11:59:21.726Z",
                    "updated_at": "2023-03-17T11:59:21.726Z",
                    "deleted_at": null,
                    "value": "2023-03-23T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GVQQ0NBCPFEK7X3AG08SPCQA",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GW9V8MR5CS4TZ49A3A8Q6209",
            "created_at": "2023-03-24T12:59:57.355Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 13,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GW9V8MR67H8XKCKWWNG1S1ZT",
                    "created_at": "2023-03-24T12:59:57.355Z",
                    "updated_at": "2023-03-24T12:59:57.355Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GW9V8MR5CS4TZ49A3A8Q6209",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GW9V8MR7G9XHCAV4K5C4WVPZ",
                    "created_at": "2023-03-24T12:59:57.355Z",
                    "updated_at": "2023-03-24T12:59:57.355Z",
                    "deleted_at": null,
                    "value": "2023-03-30T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GW9V8MR5CS4TZ49A3A8Q6209",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GWTYVFYVY77WTKMV2EJ7H0EC",
            "created_at": "2023-03-31T04:29:46.076Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 8,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GWTYVFYWMP9S498N6PTJCKJS",
                    "created_at": "2023-03-31T04:29:46.076Z",
                    "updated_at": "2023-03-31T04:29:46.076Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GWTYVFYVY77WTKMV2EJ7H0EC",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GWTYVFYW3A3MSZVSBR1XY1BS",
                    "created_at": "2023-03-31T04:29:46.076Z",
                    "updated_at": "2023-03-31T04:29:46.076Z",
                    "deleted_at": null,
                    "value": "2023-04-06T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GWTYVFYVY77WTKMV2EJ7H0EC",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GXDZC4VQAKPVTJY4B44XR846",
            "created_at": "2023-04-07T13:44:26.030Z",
            "updated_at": "2023-05-11T14:25:26.223Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 20,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GXDZC4VR6FW20DRNDYM4CZCX",
                    "created_at": "2023-04-07T13:44:26.030Z",
                    "updated_at": "2023-04-07T13:44:26.030Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GXDZC4VQAKPVTJY4B44XR846",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GXDZC4VSD9N42ZM5F4Q6DESJ",
                    "created_at": "2023-04-07T13:44:26.030Z",
                    "updated_at": "2023-04-07T13:44:26.030Z",
                    "deleted_at": null,
                    "value": "2023-04-13T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GXDZC4VQAKPVTJY4B44XR846",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GXYP9BBYS0MRRMVTJX6YXHZN",
            "created_at": "2023-04-14T01:32:42.509Z",
            "updated_at": "2023-04-21T01:04:54.838Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 21,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GXYP9BBY99Z8KMG8MBT9TZ58",
                    "created_at": "2023-04-14T01:32:42.509Z",
                    "updated_at": "2023-04-14T01:32:42.509Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GXYP9BBYS0MRRMVTJX6YXHZN",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GXYP9BBZEPZMX8S6NVFNZB9F",
                    "created_at": "2023-04-14T01:32:42.509Z",
                    "updated_at": "2023-04-14T01:32:42.509Z",
                    "deleted_at": null,
                    "value": "2023-04-20T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GXYP9BBYS0MRRMVTJX6YXHZN",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GYGNFFTT66T72RTGD3VDD1QP",
            "created_at": "2023-04-21T01:04:54.838Z",
            "updated_at": "2023-05-02T11:59:43.207Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 20,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GYGNFFTVDXF1P3HV9G8MAN0M",
                    "created_at": "2023-04-21T01:04:54.838Z",
                    "updated_at": "2023-04-21T01:04:54.838Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GYGNFFTT66T72RTGD3VDD1QP",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GYGNFFTW9KP9JEM8EG5W7NQ6",
                    "created_at": "2023-04-21T01:04:54.838Z",
                    "updated_at": "2023-04-21T01:04:54.838Z",
                    "deleted_at": null,
                    "value": "2023-04-27T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GYGNFFTT66T72RTGD3VDD1QP",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GZ2PZC8WFDEWCG4YWD8A5KAP",
            "created_at": "2023-04-28T01:17:23.880Z",
            "updated_at": "2023-05-04T22:11:56.103Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 11,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GZ2PZC8XM7KCEW6YPE7CW0XE",
                    "created_at": "2023-04-28T01:17:23.880Z",
                    "updated_at": "2023-04-28T01:17:23.880Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GZ2PZC8WFDEWCG4YWD8A5KAP",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GZ2PZC8YQB06NHDXA4EKJ91H",
                    "created_at": "2023-04-28T01:17:23.880Z",
                    "updated_at": "2023-04-28T01:17:23.880Z",
                    "deleted_at": null,
                    "value": "2023-05-04T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GZ2PZC8WFDEWCG4YWD8A5KAP",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01GZMQTPACN1FWR1CZK2CV9J1D",
            "created_at": "2023-05-05T01:18:38.426Z",
            "updated_at": "2023-05-12T02:43:56.385Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 13,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01GZMQTPAHH8EA0HS6C939YBJ3",
                    "created_at": "2023-05-05T01:18:38.426Z",
                    "updated_at": "2023-05-05T01:18:38.426Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01GZMQTPACN1FWR1CZK2CV9J1D",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01GZMQTPAMMRZTSJ1T4CKK0DEC",
                    "created_at": "2023-05-05T01:18:38.426Z",
                    "updated_at": "2023-05-05T01:18:38.426Z",
                    "deleted_at": null,
                    "value": "2023-05-11T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01GZMQTPACN1FWR1CZK2CV9J1D",
                    "metadata": null
                }
            ]
        },
        {
            "id": "variant_01H06XFX72PKRYKY49D2Q7MTGP",
            "created_at": "2023-05-12T02:43:56.385Z",
            "updated_at": "2023-05-14T23:28:07.666Z",
            "deleted_at": null,
            "title": "",
            "product_id": "prod_01GQWWY8N55KK8J9VD8S6FZXKK",
            "sku": null,
            "barcode": null,
            "ean": null,
            "upc": null,
            "variant_rank": 0,
            "inventory_quantity": 35,
            "allow_backorder": false,
            "manage_inventory": true,
            "hs_code": null,
            "origin_country": null,
            "mid_code": null,
            "material": null,
            "weight": null,
            "length": null,
            "height": null,
            "width": null,
            "metadata": null,
            "variantParticipants": [],
            "prices": [
                {
                    "id": "ma_01H06XFX73KNK8FRQNRAP0E1T2",
                    "created_at": "2023-05-12T02:43:56.385Z",
                    "updated_at": "2023-05-12T02:43:56.385Z",
                    "deleted_at": null,
                    "currency_code": "cad",
                    "amount": 1000,
                    "min_quantity": null,
                    "max_quantity": null,
                    "price_list_id": null,
                    "variant_id": "variant_01H06XFX72PKRYKY49D2Q7MTGP",
                    "region_id": null
                }
            ],
            "options": [
                {
                    "id": "optval_01H06XFX73AA1J5YBKPG9JQ6JP",
                    "created_at": "2023-05-12T02:43:56.385Z",
                    "updated_at": "2023-05-12T02:43:56.385Z",
                    "deleted_at": null,
                    "value": "2023-05-18T20:00",
                    "option_id": "opt_01GQWWY8N74PV7HE04J7F9MKQZ",
                    "variant_id": "variant_01H06XFX72PKRYKY49D2Q7MTGP",
                    "metadata": null
                }
            ]
        }
    ],
    "account": {
        "id": "acct_01GXYNHFN16TNEBB2FKZM70VR6",
        "created_at": "2023-04-14T01:19:40.703Z",
        "updated_at": "2023-04-14T01:19:40.703Z",
        "deleted_at": null,
        "name": "Better Times",
        "cmsApiKey": "",
        "cmsSecretKey": "",
        "storeUrl": "https://mycomedytickets.com",
        "analyticsCode": null
    },
    "categories": [
        {
            "id": "pcat_01GXYNTCV3R82NBT1A9P79PX3C",
            "created_at": "2023-04-14T01:24:32.733Z",
            "updated_at": "2023-04-14T01:24:45.119Z",
            "name": "Better Times",
            "description": "",
            "handle": "bettertimes",
            "is_active": true,
            "is_internal": false,
            "parent_category_id": null,
            "rank": 0
        }
    ]
}`)
        const testing = await get(`/seo/events/${productId}`)
        console.log("just what is this product returning ", JSON.stringify(testing, null, 2))
    } else {
        json = await get(`/seo/events/${productId}`)
    }
    */
    if (productId === 'prod_01GQWWY8N55KK8J9VD8S6FZXKK') {
       const product: Product = await get(`/seo/events/${productId}?cachebreaker=yes`) as Product
        product.activeVariants = product.variants
        product.inactiveVariants = []
        return product
    } else {
        return productTransformer(await get(`/seo/events/${productId}`)) as Product
    }
}


export async function generateMetadata({ params }: any): Promise<Metadata> {
    const product = productTransformer(await get(`/seo/events/${params.productId}`))
    const comics = product.variants.flatMap(v => v.variantParticipants.flatMap(vp => vp.participant.name))
    return {
        title: product.title,
        description: product.description,
        keywords: ["comedy", "shows", product.venueArrangement.venue.name].concat(comics)
    }
}
