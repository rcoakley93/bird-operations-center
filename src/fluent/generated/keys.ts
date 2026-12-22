import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    'acl-connection-create': {
                        table: 'sys_security_acl'
                        id: 'bd1534ec5b844a7ba7194a9f7d833853'
                    }
                    'acl-connection-delete': {
                        table: 'sys_security_acl'
                        id: 'f6bce1264814444094dcb1d80dd025de'
                    }
                    'acl-connection-read': {
                        table: 'sys_security_acl'
                        id: 'a81baa07116040408b074045185b89fe'
                    }
                    'acl-connection-write': {
                        table: 'sys_security_acl'
                        id: '89309db950ca44b6b96ff4a338303378'
                    }
                    'acl-intrusion-create': {
                        table: 'sys_security_acl'
                        id: 'fc6839da55294c78bec1151963d736d5'
                    }
                    'acl-intrusion-delete': {
                        table: 'sys_security_acl'
                        id: 'b38f5c6ab5fe4332ae43fdc8addd4e12'
                    }
                    'acl-intrusion-read': {
                        table: 'sys_security_acl'
                        id: 'a8931a4f54f64322aea48c6467e08fb5'
                    }
                    'acl-intrusion-write': {
                        table: 'sys_security_acl'
                        id: '054b1d57ab95408cacc7222224aa2175'
                    }
                    'acl-rest-feed': {
                        table: 'sys_security_acl'
                        id: '9aabaef9b6884733950ab51bdb29e67e'
                        deleted: true
                    }
                    'acl-rest-ops': {
                        table: 'sys_security_acl'
                        id: '6541dc236ec7402b83ae45f6896f1443'
                    }
                    'acl-review-create': {
                        table: 'sys_security_acl'
                        id: 'a225433693d44e73bfe4ef37f4da1492'
                    }
                    'acl-review-delete': {
                        table: 'sys_security_acl'
                        id: 'fe5ca5c5edbc4311aae7556e4b301176'
                    }
                    'acl-review-read': {
                        table: 'sys_security_acl'
                        id: 'ab988122863b41ee9975e58c099116df'
                    }
                    'acl-review-write': {
                        table: 'sys_security_acl'
                        id: '2c8870771ba84945bdad8079cab194ac'
                    }
                    'acl-species-create': {
                        table: 'sys_security_acl'
                        id: '6fa7d08abd9f4172ab1d8a59a7f84155'
                    }
                    'acl-species-delete': {
                        table: 'sys_security_acl'
                        id: 'f404bffce90744ac876e36bf5233904e'
                    }
                    'acl-species-read': {
                        table: 'sys_security_acl'
                        id: '2bdc0a5f9a1f44e28618fcb4cf4709f4'
                    }
                    'acl-species-write': {
                        table: 'sys_security_acl'
                        id: 'e6bbabba61214bc49780fbc6e387bb21'
                    }
                    'acl-visit-create': {
                        table: 'sys_security_acl'
                        id: '773b6edbe9c545b0bd75b2c710afd5f9'
                    }
                    'acl-visit-delete': {
                        table: 'sys_security_acl'
                        id: 'aa37b1636622410ca1cb7acde165b5e2'
                    }
                    'acl-visit-read': {
                        table: 'sys_security_acl'
                        id: '33a3dfac89de460c940697d65b4ef369'
                    }
                    'acl-visit-write': {
                        table: 'sys_security_acl'
                        id: '26ced9d5147642a2a1e1deb06e54a669'
                    }
                    'api-feed': {
                        table: 'sys_ws_definition'
                        id: '75072b26aa8747cc933ae096d99fd1bb'
                        deleted: true
                    }
                    'api-ops': {
                        table: 'sys_ws_definition'
                        id: 'e3a9522d3ae34a34bd4d5dfb04a03909'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '6784ece4fa79428fab64c9e9e0d98867'
                    }
                    'br-apply-verdict': {
                        table: 'sys_script'
                        id: '61473f7c73ca47599b97da66d762cd2e'
                    }
                    'br-check-verdict': {
                        table: 'sys_script'
                        id: '447dde1ecef84b8a80d4db51bc9e17be'
                    }
                    'br-triage': {
                        table: 'sys_script'
                        id: '4c65247e707149c7b8d9cfea6449d125'
                    }
                    'feed-ack': {
                        table: 'sys_ws_operation'
                        id: 'ef41afaf9651446a9b801cc25ec740b3'
                        deleted: true
                    }
                    'feed-corrections': {
                        table: 'sys_ws_operation'
                        id: 'a6c57475a6d64e9781cf0d9a492f672d'
                        deleted: true
                    }
                    'feed-photo': {
                        table: 'sys_ws_operation'
                        id: 'b690ed24e9de4034bf3fe309ffcef4cb'
                        deleted: true
                    }
                    'feed-species': {
                        table: 'sys_ws_operation'
                        id: 'b8141dbfccc840679626a666d2f5c50b'
                        deleted: true
                    }
                    'feed-visits': {
                        table: 'sys_ws_operation'
                        id: '35475ae63d5546fba692cf869bdfe23d'
                        deleted: true
                    }
                    'formatter-photo-intrusion': {
                        table: 'sys_ui_formatter'
                        id: '49aa83860fc24ba2a6d8764679477dd8'
                    }
                    'formatter-photo-review': {
                        table: 'sys_ui_formatter'
                        id: '3b01c19aa5724a13a08c385d31292d0c'
                    }
                    'formatter-photo-visit': {
                        table: 'sys_ui_formatter'
                        id: '3f8515d32de145cc80f82b7b7086184e'
                    }
                    'job-pull': {
                        table: 'sysauto_script'
                        id: '45777163a07d4c5dbb5e6c489b67cea4'
                    }
                    'macro-photo': {
                        table: 'sys_ui_macro'
                        id: 'b9b3fe4c238a42748d5c0ee6a8d4f129'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '276aaba947e54b98af44b90cfaa0d01a'
                    }
                    'mod-center': {
                        table: 'sys_app_module'
                        id: 'dea52128be9c4f83b19dda6e05e6fd54'
                    }
                    'mod-intrusions': {
                        table: 'sys_app_module'
                        id: '78c089be98f54dfabdca69eae9a48a71'
                    }
                    'mod-reviews': {
                        table: 'sys_app_module'
                        id: '2429b940d95e41b8b1534ca3e6f1725b'
                    }
                    'mod-species': {
                        table: 'sys_app_module'
                        id: 'fd15593494a4459da485b25b7ea4df6c'
                    }
                    'mod-visits': {
                        table: 'sys_app_module'
                        id: '2d6f257a784a48308c3f57e21cbdd729'
                    }
                    'ops-clear': {
                        table: 'sys_ws_operation'
                        id: 'df0e1950f853485bab289ed9edc56165'
                    }
                    'ops-connect': {
                        table: 'sys_ws_operation'
                        id: '87fc2243261a45ba841a8aae4e674bc5'
                    }
                    'ops-intrusion': {
                        table: 'sys_ws_operation'
                        id: '80b14acb46d44a4e9d2c2bfd435021a0'
                    }
                    'ops-overview': {
                        table: 'sys_ws_operation'
                        id: 'cfc34e1d4e7b4711a8c795a01a8913b1'
                    }
                    'ops-replay': {
                        table: 'sys_ws_operation'
                        id: 'd14f7588b8f54fc0b02ec58416957864'
                    }
                    'ops-review': {
                        table: 'sys_ws_operation'
                        id: '80d4bd7edc4b45f89d2f1837b2c828e6'
                    }
                    'ops-samples': {
                        table: 'sys_ws_operation'
                        id: 'c101e32a62d74ffb9adbf82098197b72'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'd9d4a2ae9161478b81905b123e025cc3'
                    }
                    'prop-alert-window': {
                        table: 'sys_properties'
                        id: 'e1431cf2fc684296b1947e291a9cbe9b'
                    }
                    'sla-resolve': {
                        table: 'contract_sla'
                        id: '58503cd47ccd4f28b6414bbcee15dbe2'
                    }
                    'sla-respond': {
                        table: 'contract_sla'
                        id: '9ff2b37b931945faadcceca297553ded'
                    }
                    src_server_actions_ts: {
                        table: 'sys_module'
                        id: '24664062ef3148ab98787c391b6dcd56'
                    }
                    src_server_feed_ts: {
                        table: 'sys_module'
                        id: '9b5726b44ef54f62a5f4333ff8f58a6e'
                    }
                    src_server_lib_ts: {
                        table: 'sys_module'
                        id: 'e84ac180391f4f96a2271b9288b9bea8'
                    }
                    src_server_ops_ts: {
                        table: 'sys_module'
                        id: 'dfb414d15d92432db4516b4b3123b056'
                    }
                    src_server_reviews_ts: {
                        table: 'sys_module'
                        id: '89921947e0774eeb96b31d648aa273af'
                    }
                    src_server_samples_ts: {
                        table: 'sys_module'
                        id: 'e43f3245a6c14d58a8fb283afec80094'
                    }
                    src_server_triage_ts: {
                        table: 'sys_module'
                        id: 'd3739bbe43a848e9a6d0b7840bd0eb2f'
                    }
                    'ua-acknowledge': {
                        table: 'sys_ui_action'
                        id: 'd2f2af9eb14a45c3acecba92595629d1'
                    }
                    'ua-confirm': {
                        table: 'sys_ui_action'
                        id: '622067bbef6043dda41b59c20fe45060'
                    }
                    'ua-not-a-bird': {
                        table: 'sys_ui_action'
                        id: '5ba3b3fb9351406db56901aed1579f9f'
                    }
                    'ua-resolve': {
                        table: 'sys_ui_action'
                        id: '996e213e4a2e4720940b4357dc20edab'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_form_section'
                        id: '006be330d61c425cad3f8ae2e34c884e'
                        key: {
                            sys_ui_form: {
                                id: 'b72c30a6ecb144ab8bd2ac5fbd280ffc'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '00c428a04d92457b873e81089ed86eb9'
                        key: {
                            name: 'x_bird_ops_visit'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '01c0b1cc64e74f6b9c6e5a0c65dc71dc'
                        key: {
                            name: 'x_bird_ops/main.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '021100c1b22a4c68a73cc24904bb1e51'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '02909fb14b124983813f1e6b58fbc48a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '034a94b6308a4546b7bd4859822de9f0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '03e105ab500842b08f6f5000049ef289'
                        key: {
                            name: 'x_bird_ops/main'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '042c12a0b92949a588bbe9ddf12b7daa'
                        key: {
                            name: 'x_bird_ops_visit'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '05f01709cd12414d83f44433ef76332d'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'last_breach_at'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '06d5cae526d14861b0fd2784905b4728'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visit'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0769c853199841ae8e5d3c631177a43b'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'best_guess_confidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '07ccf94fd18c4d61b368648127ea73c7'
                        key: {
                            list_id: {
                                id: 'd22f7b2bc3ef4ce797586fc01341a53b'
                                key: {
                                    name: 'x_bird_ops_species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'is_intruder'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '087c8a01bf9a4460b886ba3f78b8cbc2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correction_message'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09041e3a12ae4e19ad50cae0ac76afc0'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '09091f1bb2734c46b07a3fafea210d29'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'best_guess_confidence'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0afc488faf73494496d26ea60dc13bc0'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'label_state'
                            value: 'unknown'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '0e39bd1d79dc49e18985a4ec61598f08'
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'reviewed_here'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0f39144581ff4bc2b659c0e66c5e4b8d'
                        key: {
                            sys_security_acl: '89309db950ca44b6b96ff4a338303378'
                            sys_user_role: {
                                id: '56330914db30489d81a5a2f9c537bd7f'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0f76e2c669334d8ea8b0cfd6b11605cb'
                        key: {
                            sys_security_acl: '33a3dfac89de460c940697d65b4ef369'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '103dbb138946484b8a7198930a71cfa9'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '112a2d55642e45e789b8ec013131cd33'
                        key: {
                            sys_security_acl: 'a225433693d44e73bfe4ef37f4da1492'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1360d768d98f442e977ddea30396772c'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'origin'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '141f4d84e87d4518a16108545458c6e0'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'version'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '14a2617f9db24132b2d41ebf21a16c35'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'best_guess'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '157a9ecc2a07485a9bedab4107abfe57'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'species'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '16bc48bb9bda4cfcbbda6c185de47a62'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '170f35762aed40be87c4414de42ccec5'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visit'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1754201299c540baac0f51cda0da5989'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1798ab80314b4f768814150e3f74269a'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1873fed34c6a40a98208feeaa0595ddb'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '18af68d1312d43a8a2712a7fcc7031d0'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'origin'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1925e5fbfdd64d34b22109bd53c0cf23'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'first_label_state'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1a52d00997bd4d46a8602a5f7bd25882'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'reviewed_here'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1abaab9a81a34e98aeea3936609d53d9'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'duration_s'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1b3a8fe669834627a71985ba0feb4a21'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'confirmed_species'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1edae15bad1b4108a912695e72d93ec6'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'api_key'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1f712dddfef644a4b6e1f536441763b9'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'scientific_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '200477430bf54fab92e2a7e575522446'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'visit'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '20bb3e5242934da785698323a4604995'
                        key: {
                            logical_table_name: 'x_bird_ops_visit'
                            col_name_string: 'started_at'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '20d3a424fe134153852f83cc7882f676'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '217bdb600a69409bb95e9ea700409b84'
                        key: {
                            name: 'x_bird_ops_species'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '21831c077a60441f9b99a5ca34ffccff'
                        key: {
                            sys_security_acl: '773b6edbe9c545b0bd75b2c710afd5f9'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '22037f8c88e24dbebd3bffa2fa25e1ee'
                        key: {
                            sys_security_acl: 'fe5ca5c5edbc4311aae7556e4b301176'
                            sys_user_role: {
                                id: '56330914db30489d81a5a2f9c537bd7f'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22d8107558c3483bad549be6f78dcd39'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'origin'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '23159c6641c8402197f5eb00f7ed3beb'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'label_state'
                            value: 'ai'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '23b9ce5c08cb45dc8fe3712adea75865'
                        key: {
                            list_id: {
                                id: '47d76f5f6c8749369740a7339fa88919'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '24b4b98cdc00443e9c0faad8b4acdf64'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sex'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '258486efb8c841e38c3202fe1484f8a4'
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'species'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '2669c16d995242749e544c704473a201'
                        key: {
                            application_file: '79c71fdbdcaf41ecb3da2f0c770e544e'
                            source_artifact: '83fa5b235f0a4369ba772782ff478fec'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '28cc7d4cb9e94d5abf9f1cabcfb7b976'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'origin'
                            value: 'replay'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '28e191d98a83417cacb5e31382c6bffa'
                        key: {
                            name: 'x_bird_ops_visit'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2a1c860b908042f99bf4b4105436cb33'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'best_guess'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2ce04d6798464f8e9875be3389d47592'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'slug'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2d0d5b14902e48a2aa813ab19af8bda0'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'last_breach_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2dd92dc3a9f945968944ab3a399ae51e'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'is_intruder'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '31c24cc466554306b30503b919ad1bf5'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'duration_s'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '321411c2147b4468842dc5927c5ba3db'
                        key: {
                            name: 'x_bird_ops_review'
                            caption: 'Review'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '323f88805f6a4fdb8d8596c7c9795c1c'
                        key: {
                            sys_security_acl: 'f404bffce90744ac876e36bf5233904e'
                            sys_user_role: {
                                id: '56330914db30489d81a5a2f9c537bd7f'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '33b4015a9f9743d8bd8111d7d0f150ca'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'label_state'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '33ca682bcb184d6b97bae09001ca8f7c'
                        key: {
                            name: 'x_bird_ops_review'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '341af6d089b14867bd4b62627b87993f'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '343e365fddde4ee0b3278e425de73cae'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            caption: 'Security incident'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '343f7360e4414383add864ee694d1421'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '34a0a50355ce4b5c8a0b92a23bf907f9'
                        key: {
                            list_id: {
                                id: '47d76f5f6c8749369740a7339fa88919'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '35e91ede3ab74c478fe6b84e2fe7ea30'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'verdict'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '365d8536d7f340c38238d5bd7016b247'
                        key: {
                            list_id: {
                                id: '021100c1b22a4c68a73cc24904bb1e51'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '37212751f1354af4a5a94f2299856a78'
                        key: {
                            list_id: {
                                id: '47d76f5f6c8749369740a7339fa88919'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'opened_at'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '394ed336c40b40538b0a9f25ec722ec4'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'last_checked'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '39f67646f5c748e78bfca031e8814d64'
                        key: {
                            category: 'x_bird_ops_review'
                            prefix: 'WHO'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3ac594b07cde4b1bb4a94913d4c5208e'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'best_guess_confidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3adf4e54e6504637a31ac0bb02cebb64'
                        key: {
                            sys_security_acl: 'e6bbabba61214bc49780fbc6e387bb21'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '3c0591bb34144b4bb72b3dc0ff4d94f9'
                        key: {
                            name: 'x_bird_ops_review'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '3c788a5414fe4a33b2381da44172b69a'
                        key: {
                            sys_ui_action: '622067bbef6043dda41b59c20fe45060'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3d51a3366ec541fd8e19ba21e8c8522c'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'best_guess'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3e5acc833d3245e696ea33c9506295db'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'breach_count'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3e9b4bd5c3754428b8ae11704cf0be9f'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_state'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3eda8477b75c4a23a415a6ec87c51c16'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'confidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3ff5f85ab7ef445d90a0381c9f219827'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4022ab59738c452e9458a5fc6396bdb4'
                        key: {
                            sys_security_acl: 'a8931a4f54f64322aea48c6467e08fb5'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '42c1832ffbd540a281df84111f74c27a'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'intrusion'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '450cca0f89c94ef3b0dc1bde57add608'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'confirmed_species'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '45583387fb0543d4afbdbf2cab1a4c6f'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'scientific_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '455e4d7cf8a34c9eae60c1a76645fa9c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '45aeeadabe1643caad781d40c7f2b0c4'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'breach_count'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46700b87048746669be4b4aa0c6a51f9'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_message'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '47d7292d53724225b66ec11defadcfe5'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '47d76f5f6c8749369740a7339fa88919'
                        key: {
                            name: 'x_bird_ops_review'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '481b95c550164d298a8e6ef4984217a4'
                        key: {
                            list_id: {
                                id: '47d76f5f6c8749369740a7339fa88919'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'best_guess'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '491659a06d964e87bc0e0dd2d72f9c35'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'last_checked'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '494e1011af344817b9183106c58acda2'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'suspect'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '49967cf6eef94e4991a4d403e843333a'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4b8797a2959c469cb2b45371b4e8942a'
                        key: {
                            name: 'x_bird_ops_species'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '4c7d43369421441b833aae00133d50b8'
                        key: {
                            sys_ui_form: {
                                id: '3c0591bb34144b4bb72b3dc0ff4d94f9'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4d19681de3c641e49d9dd646bff8cc05'
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'confidence'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '4d875d0895a24e0b90a39e48dc724c47'
                        key: {
                            list_id: {
                                id: '021100c1b22a4c68a73cc24904bb1e51'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'closed_at'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4e332ae5201748cf8b3f198b100d1682'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_breach_at'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '507ebdcfaad545c3ba80e821423ee218'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '8'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '50ff14c31e5c41e79b971e8f4c8fc91d'
                        key: {
                            application_file: '03e105ab500842b08f6f5000049ef289'
                            source_artifact: '83fa5b235f0a4369ba772782ff478fec'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5169d9435976438285c316793fccc411'
                        key: {
                            name: 'x_bird_ops_species'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '51728917773345aa94891fa6fd6745a3'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '5295af5c232340c1a21c7d646413de56'
                        key: {
                            category: 'x_bird_ops_intrusion'
                            prefix: 'SQRL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '531ed337fce54dcbb113fbe54fd5238c'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'photo'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '53a08072ef9c4b6fab7c98ab732d78a7'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'visit'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5413734b8eaa488c81ce81f391d65a9f'
                        key: {
                            sys_ui_section: {
                                id: '777808613d8241dab60144b2617cc232'
                                key: {
                                    name: 'x_bird_ops_species'
                                    caption: 'Species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'scientific_name'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '541b30f250b54160994b393010e99210'
                        key: {
                            name: 'x_bird_ops.operator'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5445256769b04569a4306357ad847539'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'species'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5594fd5111504ece8ba4330c8426f247'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'reviewed_here'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '563fd474179041f7b3792f6fd0c025be'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '56c4bffe442240fc869eaf83e5e6f38c'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'address'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '57a83c25093e480dbd7aeb1e42d31335'
                        key: {
                            sys_ui_section: {
                                id: '777808613d8241dab60144b2617cc232'
                                key: {
                                    name: 'x_bird_ops_species'
                                    caption: 'Species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'is_intruder'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '57a9a588e4a4453cafd3c2ce58b55a3e'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'started_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '5966bcb8ebe34ea69b9199404562f68f'
                        key: {
                            list_id: {
                                id: '021100c1b22a4c68a73cc24904bb1e51'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '597eb4d15b4e4e6bafc824840bfc4a5e'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'sex'
                            value: 'both'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5adebd7ffd944930af31b8504f995440'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'intrusion'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5b1118f1190c401e9b7e819390efeee0'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'acknowledged_at'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5b954ff7e3e14c2ba1e68d92d510abb1'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'verdict'
                            value: 'not_a_bird'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5d580d3859f04ff196c78f4d63bedf26'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'label_state'
                            value: 'corrected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e6f9ce3b5114999930049425d0223d4'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'photo_clip'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5ed7b2d237d34754ac8ce81afdc35365'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'best_guess_confidence'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '601ba42a4ceb4b9e8fdc556cc06d4d72'
                        deleted: false
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '16'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '60257ad87e8d47209ae089d18708b119'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'clip_count'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '602cbc0bf7fd462784cc804d7b3f411d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'verdict'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '62abd12a19aa4ff6945381694c121dbd'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'slug'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '65f4a28ff0c941b6b038915bdf02deca'
                        key: {
                            name: 'x_bird_ops_review'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '666c2104742a448aa7f8b0e65970b13f'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '66bfe260fcfd46a183705f1171fb1464'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'sex'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '676ab3299e6d44c5aa593e62fc0f7995'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'last_error'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '678004ca287a46a2829612c4b01384d3'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'suspect'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '683b54fef08d4c57a68a928cd7ac011f'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'reviewed_here'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '68cf17411989427d92303bb0b32d7d62'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'species'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6b5f11e4e1f54c5bb7cc58f089f764ab'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'best_guess'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b82732cb12a464bb7599bc831214d16'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'best_guess_confidence'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6c77513e7b7e412080c2896657fb5a12'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6ce90203e6c542819539c0242c545b16'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d4b9d84f3e345379b3dcc0b252a1bb0'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6dd01c3eebd748b1962dc7950ff255ba'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'best_guess_confidence'
                            position: '5'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6e3e45edc87c4b9a8f776d18ff0d0572'
                        key: {
                            name: 'x_bird_ops_connection'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '71bf816ecf3147eea516d057940d6249'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '72c5f39b98b94903aa31b149cea0b4f4'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '753f0edca862416eac825dbd6b315495'
                        key: {
                            sys_security_acl: '2c8870771ba84945bdad8079cab194ac'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '76292b0d20fe4faa8928fe09ced8addc'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'label_state'
                            value: 'superseded'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '777808613d8241dab60144b2617cc232'
                        key: {
                            name: 'x_bird_ops_species'
                            caption: 'Species'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '77add7cce7564d9199ce74b005bf6da4'
                        key: {
                            sys_ui_action: 'd2f2af9eb14a45c3acecba92595629d1'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '79b01cc71e854d2fbb50bc2518afc56c'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration_s'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '79c71fdbdcaf41ecb3da2f0c770e544e'
                        key: {
                            endpoint: 'x_bird_ops_center.do'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7cc544bc87c84386ad67cf40eecc0978'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'description'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7df214e8cd9a4943805d9a6eb009caf2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'last_breach_at'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7f177e19a0f846818cead59a006402ab'
                        key: {
                            list_id: {
                                id: 'd22f7b2bc3ef4ce797586fc01341a53b'
                                key: {
                                    name: 'x_bird_ops_species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8172bd7a95d940e887e2ffaee6265b2e'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'verdict'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '81eb2607b72d4e5181a2c69194ea73cb'
                        deleted: true
                        key: {
                            name: 'x_bird_ops.feed'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '833af9b2c1404b039cb77e11db158480'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'origin'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '83e7540949e24c2897564094e7d8671a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '10'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '83fa5b235f0a4369ba772782ff478fec'
                        key: {
                            name: 'x_bird_ops_center.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '84f41b26406c410591ac89d4582cc97a'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'confirmed_species'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '85aab591758e4fcea7a8df39d923516e'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'sex'
                            value: 'female'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8648386dbfb64e11a96d0a053dfae410'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'clip_count'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '872fad081fcc498a9dd6b310f6b34e7c'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'clip_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8778acf0e2d44edfa45f088bef988e5d'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '87dddfac22c44a95b8bc43209d106b68'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'sex'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '87f91764dd4041d59e7d2de2db891004'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '88860be019ff4e5ea49bbd6ba18bd783'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'acknowledged_at'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '8888b6f6b35041e5acc7503e0100a24d'
                        key: {
                            sys_ui_action: '5ba3b3fb9351406db56901aed1579f9f'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '89d5967225fe4ba783a9882059ae9be5'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '8a9d31f3d20840409f89bfeff6cd6b98'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8b1df8974efc4fd8b96d7e90f778c627'
                        key: {
                            sys_security_acl: '26ced9d5147642a2a1e1deb06e54a669'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8eaedbf870144300b31b369647a152ba'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '8f81cee3326241b6889b89dea3b4e218'
                        key: {
                            sys_security_acl: 'a81baa07116040408b074045185b89fe'
                            sys_user_role: {
                                id: '56330914db30489d81a5a2f9c537bd7f'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '900bacde0cf94c7e8c5cdef3ebf96ae3'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'started_at'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9038697ce7dc4de4aaa999e372c505e7'
                        key: {
                            sys_security_acl: 'bd1534ec5b844a7ba7194a9f7d833853'
                            sys_user_role: {
                                id: '56330914db30489d81a5a2f9c537bd7f'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91a4f9a58c3e4f0e9a5afad0e21feb6b'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91ebf5d16ca948508fc21a9c4d728316'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '91ef8e5768b143d4b8bf71b1443509b6'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '93a4d457ad014067a3a2662c3efaae67'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'started_at'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '93b0cf60c417476b901e3f05a050fc26'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'confidence'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96129507f4f4482dbacff9fbcacf0a50'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'breach_count'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '96190e6eecfc4f3582a0aec108a418e2'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'photo_clip'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96521b01968e4ac88bb66edee827c379'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visit'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '96bbbb57c3d14094baea2aa89be40e3d'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'label_state'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9759c134358e4cfd878a21dcce77c716'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9788d9214556444c9684dd72940c5d9c'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'priority'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9834057ecfef466fb7e34acc5d955224'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_state'
                            value: 'none'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9a4b340c99034e6c9d947e45a459dff2'
                        key: {
                            list_id: {
                                id: '47d76f5f6c8749369740a7339fa88919'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b8c0c5927814039a11de64c33fcadad'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'visit'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9bf00fdfc6434e31ba3aaf0faccf5c53'
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'clip_count'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9c6a00d2544941979880a41a924abadd'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'verdict'
                            value: 'species'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9e0c6173a43d41f39f5dbdffd1dc6c2c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'confidence'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9e3afc6232e445b2ab67683568894d77'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f53b184311743e7b045b8e1f48248f9'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'confirmed_species'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9fa8ef9991cf4aa08e73bc796a4b6cd8'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'api_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a0e93037ce164fdd9e76e616dae05d36'
                        key: {
                            list_id: {
                                id: '47d76f5f6c8749369740a7339fa88919'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a2243eb6aca444598be2970bd429bb04'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'verdict'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a2ab8e6fe30c48c196853fb4f833665d'
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'label_state'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a3723f82caa148f1a57abc59da0b440e'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'clip_count'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'a47620e950bd4494b23dca2109e57a06'
                        key: {
                            name: 'x_bird_ops_intrusion'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6bb5ff17de9482eac61f416894916a4'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a6f36db59ddb4804b749d6e9e8754392'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'sex'
                            value: 'male'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a7e5c3e558694f7e8f8ad9bdd5e7c871'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'label_state'
                            value: 'not_a_bird'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a80e66159dc14e6fad64cdd1ba49c591'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'a895b14262c44db3b0f94ea0c7084ee8'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'label_state'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'a8efcd783ec44e4993a1013400ab831e'
                        deleted: true
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'correction_state'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a998034642134acab17f0319525a0fbc'
                        key: {
                            sys_security_acl: 'b38f5c6ab5fe4332ae43fdc8addd4e12'
                            sys_user_role: {
                                id: '56330914db30489d81a5a2f9c537bd7f'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a9ca0d543f084c919ae11eabef75d97f'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'species'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ac840055e6e6444f9aafc2439aab47aa'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'last_error'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'aca2be472f804a049c39a19bbbd89336'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_state'
                            value: 'sent'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'acc1c3ac1ddd4c4d85e77d200db3c4ae'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ae04c669f5eb49159597850acaa8c166'
                        key: {
                            sys_security_acl: 'aa37b1636622410ca1cb7acde165b5e2'
                            sys_user_role: {
                                id: '56330914db30489d81a5a2f9c537bd7f'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af5cbab06392419795a412e864546f05'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'af7b9c8a21034ce7a61d063a1228890f'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'confidence'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'aff24533557b4d49a12824c0c2eb6d6c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b31dd2c3b7064cbca2454af253a776c9'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'label_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b418b6bc731740f09c0ad2311b25e5fe'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b45b4c9456194e37b09e04ce23f0dd7f'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b4d082dbb6064790968e53dc9feac44c'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'b53973cee39b4805ac04d815544f928f'
                        key: {
                            sys_ui_form: {
                                id: '217bdb600a69409bb95e9ea700409b84'
                                key: {
                                    name: 'x_bird_ops_species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '777808613d8241dab60144b2617cc232'
                                key: {
                                    name: 'x_bird_ops_species'
                                    caption: 'Species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b6d436a4e46d4a3fb744f2311fbfeb4b'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'x_bird_ops_bird_photo.xml'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b725115a3aef4cff9c965bcb230e2154'
                        key: {
                            sys_security_acl: 'fc6839da55294c78bec1151963d736d5'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'b72c30a6ecb144ab8bd2ac5fbd280ffc'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b83f4dbbb12c409887199b86500cdc2d'
                        key: {
                            sys_security_acl: 'ab988122863b41ee9975e58c099116df'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b96bbf07d2bb46c2b16d7b6d1d08670a'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'best_guess_confidence'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9c2adbfd67b4dd193b5a91e6d5f3cd1'
                        key: {
                            sys_ui_section: {
                                id: '777808613d8241dab60144b2617cc232'
                                key: {
                                    name: 'x_bird_ops_species'
                                    caption: 'Species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'slug'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'bdd007d1affe423691ebbbb4956c6795'
                        key: {
                            name: 'x_bird_ops/vendor-react-dom--7ff6a980.js.map'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'be865cdf3a46428db9518e7e9150b03a'
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bfce679bf3bc4a8c94404269d826e00e'
                        key: {
                            sys_security_acl: 'f6bce1264814444094dcb1d80dd025de'
                            sys_user_role: {
                                id: '56330914db30489d81a5a2f9c537bd7f'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'c0338baebfe44bf39b3e7ffebe9e7448'
                        key: {
                            application_file: '01c0b1cc64e74f6b9c6e5a0c65dc71dc'
                            source_artifact: '83fa5b235f0a4369ba772782ff478fec'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c1163de154f1483bb65de92342ed7726'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'c2a6940fd7b440f6acd78691ef401826'
                        key: {
                            list_id: {
                                id: '021100c1b22a4c68a73cc24904bb1e51'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'short_description'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c545739760bc45609f5478b4f053c548'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'best_guess_confidence'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c57585dcdfb249c69e5b645d162a6ba2'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correction_state'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c58ff99db97049c78ef8b50b283acf40'
                        key: {
                            sys_security_acl: '054b1d57ab95408cacc7222224aa2175'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c630f77b2b014d9da1d7dad919ac95c7'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'intrusion'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c6bdd2ed7562474eb55940c3d4ac14dc'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c72e4c2a3dae48bdbad77a1d557a52a2'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'origin'
                            value: 'live'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'c7a9ab3aac634dc68124e82c25ef267e'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c93a138f7c6e4d42a1aa5c96b91e8d52'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'best_guess'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ca3de77855a647858a440accdcaaf277'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ca60e6c7d65944968139c814feef2bc7'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'breach_count'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ca896ef2e7ba4438a3cd045cbc8263bb'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'suspect'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'cbc8f9c8abf94df2ba2d9947f23f47a1'
                        key: {
                            logical_table_name: 'x_bird_ops_visit'
                            col_name_string: 'source_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cbfae94689484198a4845911b2e86cbd'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'best_guess'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'cddcedcfffca4430970f6a9d4ad0a90b'
                        key: {
                            list_id: {
                                id: '021100c1b22a4c68a73cc24904bb1e51'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ce9ed00b177746c995645a109dfd612f'
                        key: {
                            sys_security_acl: '6fa7d08abd9f4172ab1d8a59a7f84155'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cf79f4fc18f849f69486747509033a8f'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd0b4874cf9e74dc0b0b16af56fe9b6b8'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correction_state'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd1a71342a0fd471da255870345a01f8e'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'x_bird_ops_bird_photo.xml'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'd22f7b2bc3ef4ce797586fc01341a53b'
                        key: {
                            name: 'x_bird_ops_species'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd2960a8c55be48e5bb5af8cafbf67c83'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd409ae3432f44dbdb3d10bfdff3f55af'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd424f4b59ec645e5b4294f0e06b9ec00'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'source_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'd48d63ef9b224cc7bf660db830e19342'
                        key: {
                            application_file: 'eea782383c7941f3bb76d2586d60ad19'
                            source_artifact: '83fa5b235f0a4369ba772782ff478fec'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd4ff052faf2d4e65895adada665d997d'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'sex'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd51897a44cfb4a3d85253aedbf30823e'
                        key: {
                            sys_security_acl: '2bdc0a5f9a1f44e28618fcb4cf4709f4'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'd55031876c8540c3acc1f4776ed59cd6'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_state'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd671c7f20ee546ccaf3f99d8ca94d033'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'address'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd7459a5e12784808b5067bdb821c470c'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd8dc891503ee46198d2ce092c61111e7'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'da4654a7319a40f6beca69837aa77eae'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'best_guess'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'db0a6288e4684d87b2af4afa189ef801'
                        key: {
                            list_id: {
                                id: '47d76f5f6c8749369740a7339fa88919'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'confirmed_species'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dbc95bcceb9b489fb56a4f06b0666c11'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'source_id'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc1075e576e647aebdcc480ef1ebbfc4'
                        key: {
                            sys_ui_section: {
                                id: '777808613d8241dab60144b2617cc232'
                                key: {
                                    name: 'x_bird_ops_species'
                                    caption: 'Species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'dd533025f3f14ec2a0509e0687a94372'
                        key: {
                            list_id: {
                                id: 'd22f7b2bc3ef4ce797586fc01341a53b'
                                key: {
                                    name: 'x_bird_ops_species'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'scientific_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ddf24f05965945799b9568f26aca9bd9'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'short_description'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'de31b9324063405e934523f27a951ae6'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '13'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'de614e27ceda477e8393d83bd8899d40'
                        key: {
                            name: 'x_bird_ops_intrusion'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df39c845d0144cf9a9595fa3db03773d'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'is_intruder'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e0663c39a7d348c5a5166e6cc8c1bd44'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'feeder_day'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e0773e6a17d7488eb67b9cdaf84b35f9'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'origin'
                            value: 'sample'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'e0cd2ace13c948d183a9b999fd2e074c'
                        key: {
                            sys_ui_form: {
                                id: 'fb80a266c7eb4aa19c89589a0a04ded3'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e2c6cfa4091f4e6f888d10a733fbb1f4'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'photo'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e3fc160659b1496198f416c7e8b3ab70'
                        key: {
                            name: 'x_bird_ops_species'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                        key: {
                            name: 'x_bird_ops_visit'
                            caption: 'Visit'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'e4de6aed4218408fa5352994b48d3768'
                        key: {
                            list_id: {
                                id: '021100c1b22a4c68a73cc24904bb1e51'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'opened_at'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e53759ef3ac84447a4ab49cbda151d30'
                        key: {
                            sys_security_acl: '6541dc236ec7402b83ae45f6896f1443'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5472f69b9714d65b13a0c5280246211'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'visit'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e57923a2e8104a91a9c42064bc77359c'
                        key: {
                            name: 'x_bird_ops_review'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e61e65fbf3e848f6b25cd934c012cadf'
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e798eba2376648818f422d976eb40e2b'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'first_label_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e81baa1e7a994094b4d7a78daade18d9'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_state'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e8b26ecd44f34b369be1b04b8854790e'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e90e710a66f6403382d1333820ad74fb'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'label_state'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e96b2e67f9604b59962f0a0a5f0fabf6'
                        key: {
                            name: 'x_bird_ops_connection'
                            element: 'version'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ea28eec6a73e46299ff5ba52962a7405'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'origin'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: 'ea7ddd2cb13849c0abec0db252d67d90'
                        key: {
                            sys_ui_action: '996e213e4a2e4720940b4357dc20edab'
                            sys_user_role: {
                                id: '541b30f250b54160994b393010e99210'
                                key: {
                                    name: 'x_bird_ops.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'ecdf7e9333cf45a18737770cf79c1c78'
                        key: {
                            logical_table_name: 'x_bird_ops_species'
                            col_name_string: 'slug'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'edd5aaad73354372b6b36f74ddb5b7d6'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'feeder_day'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ee5fc10d1e87461e88612da4f023e287'
                        key: {
                            list_id: {
                                id: '021100c1b22a4c68a73cc24904bb1e51'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'breach_count'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'eea782383c7941f3bb76d2586d60ad19'
                        key: {
                            name: 'x_bird_ops/vendor-react-dom--7ff6a980'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'eea850d6d0b549569e21b919d9655864'
                        key: {
                            name: 'x_bird_ops_connection'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'efdb46b399f640fc87fdadb7ad9b2242'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'intrusion'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f018324813af45be915d5b3d2267b572'
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'x_bird_ops_bird_photo.xml'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f0f1227f419043108a8cec5e6caac146'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'correction_message'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f1434ee1ac3b44bbae62132976ad8f27'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_to'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f2a3c141fa454489ab7a50c745eec4f5'
                        key: {
                            list_id: {
                                id: '47d76f5f6c8749369740a7339fa88919'
                                key: {
                                    name: 'x_bird_ops_review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'best_guess_confidence'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f4739fe756774696a372d7ef5397a997'
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'started_at'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f4d981bda08147d286deae6be035ce03'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'duration_s'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f4dfc2f0f8b1419d921b97ad09114263'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'state'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f4fc1aed26224887931f369f0fa10e3c'
                        key: {
                            list_id: {
                                id: '00c428a04d92457b873e81089ed86eb9'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'origin'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f5d7d6a2fe4844d0bb2c9cfa8ea56212'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: 'e3fe1f4608674510a5c794c4c3afcf6c'
                                key: {
                                    name: 'x_bird_ops_visit'
                                    caption: 'Visit'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '17'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'f6aa265474044689a6a91c631dfca8d2'
                        key: {
                            category: 'x_bird_ops_visit'
                            prefix: 'BRD'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'f8314e26627a4dc99015d3a36bdfed73'
                        deleted: true
                        key: {
                            sys_security_acl: '9aabaef9b6884733950ab51bdb29e67e'
                            sys_user_role: {
                                id: '81eb2607b72d4e5181a2c69194ea73cb'
                                key: {
                                    name: 'x_bird_ops.feed'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f9d3b7fd64f74604a3aa9ecbad87ed41'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'sex'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fa118247b3e945e59707b9cef4523194'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'started_at'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fa180513201a4022b88bb406ba2f25f0'
                        deleted: true
                        key: {
                            sys_ui_section: {
                                id: '321411c2147b4468842dc5927c5ba3db'
                                key: {
                                    name: 'x_bird_ops_review'
                                    caption: 'Review'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'visit'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fa3cf4d3726948809298129d88043659'
                        key: {
                            name: 'x_bird_ops_intrusion'
                            element: 'suspect'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'fb80a266c7eb4aa19c89589a0a04ded3'
                        key: {
                            name: 'x_bird_ops_visit'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'fc8d72668ebb4e24b642c28171cb5fd1'
                        key: {
                            sys_ui_section: {
                                id: '343e365fddde4ee0b3278e425de73cae'
                                key: {
                                    name: 'x_bird_ops_intrusion'
                                    caption: 'Security incident'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'activity.xml'
                            position: '15'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'fec5871cb0b44d2e854ad45986198bae'
                        key: {
                            application_file: 'bdd007d1affe423691ebbbb4956c6795'
                            source_artifact: '83fa5b235f0a4369ba772782ff478fec'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ff91a359974e4bb1ad07424753da5d13'
                        deleted: true
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'correction_state'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ffa2572390334a60b20cc23c32983327'
                        key: {
                            name: 'x_bird_ops_visit'
                            element: 'best_guess'
                            language: 'en'
                        }
                    },
                ]
            }
        }
    }
}
