import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    api: {
                        table: 'sys_ws_definition'
                        id: 'c5c828a804c445959cd464bb6beb3e19'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'e712ef201c7e4ae29aceeefe91a9fd86'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: 'e7dca2ddb49e412d9aa90ea2e465d282'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'ce3aeec4c371424db8e9e6ebb6649d6e'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '6cf790951a8445f4bbd171c53870f0f1'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'b1e4df431a084c27b87e0290b9205cbb'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '4554f03b456f407b977843c90070954f'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: '43f13271fef24d85806415b87d5d9afd'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: '07589707a52745ad90359855fab60a17'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '91820fb9eb7a4ede9a6bffb627e83dfa'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '876e1f69f7e44dbb9da68d826c4e727a'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '58ceb8ca2dad45cb87335b2ea203e654'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: '6272ee70062b4ae2bb3226ae094e1c15'
                    }
                }
                composite: [
                    {
                        table: 'sys_db_object'
                        id: '0aae70b32c244165a785be2780b330ae'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0bd6888fb96742968a0b27f0ecb03c2a'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0d5a484bfba243f5ae5838bd2f6f450d'
                        key: {
                            sys_security_acl: 'b1e4df431a084c27b87e0290b9205cbb'
                            sys_user_role: {
                                id: 'bf93e41602b646eabf5b7889d3aa7b60'
                                key: {
                                    name: 'x_snc_wf_entitle.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '199a4ee8522d46ba8dc05fa564839198'
                        key: {
                            name: 'x_snc_wf_entitle/bundle'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a3e0f01c119411da5284d60dddd14e3'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: '7bdc2db6804f4365801a6d65d74239eb'
                        key: {
                            name: 'x_snc_wf_entitle_live.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '81313983032548c9a2f7d9e13c04c771'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '894053f8dd1440a4bdaa793efafe4670'
                        key: {
                            sys_security_acl: '91820fb9eb7a4ede9a6bffb627e83dfa'
                            sys_user_role: {
                                id: 'bf93e41602b646eabf5b7889d3aa7b60'
                                key: {
                                    name: 'x_snc_wf_entitle.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8bf8f4a3b70247abac73fcff18ba0d4d'
                        key: {
                            application_file: '199a4ee8522d46ba8dc05fa564839198'
                            source_artifact: '7bdc2db6804f4365801a6d65d74239eb'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '919db705500d41cdad6cd1c8d0196501'
                        key: {
                            sys_security_acl: '58ceb8ca2dad45cb87335b2ea203e654'
                            sys_user_role: {
                                id: 'bf93e41602b646eabf5b7889d3aa7b60'
                                key: {
                                    name: 'x_snc_wf_entitle.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '99e7be22956b4a3b951c56e612d7f349'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a6d31668ad974767a45f6ed311cf15ed'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b22d57a930a348a8ab285266432e4dc1'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b59fa3ac06ec49de86d507925a9d2f44'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b5a8e2f0638c44aab63b3248d4b39a0d'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b82184a906ca4e8fa500a98b5f1474cc'
                        key: {
                            application_file: 'dee1df5abade40ef8cc5621ea171a599'
                            source_artifact: '7bdc2db6804f4365801a6d65d74239eb'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'bf93e41602b646eabf5b7889d3aa7b60'
                        key: {
                            name: 'x_snc_wf_entitle.operator'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'cd035319fe5e4f1697435a7748a19ea7'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'dee1df5abade40ef8cc5621ea171a599'
                        key: {
                            name: 'x_snc_wf_entitle/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e7509a1793a94c54a18523833712d35f'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e863eb528c1a4da3a41ced7d38c905c2'
                        key: {
                            name: 'x_snc_wf_entitle_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'efb6c9bfdb454df3aff85db1a4912b51'
                        key: {
                            endpoint: 'x_snc_wf_entitle_live.do'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f74e71b104d44f9f8f93acd26a003e77'
                        key: {
                            application_file: 'efb6c9bfdb454df3aff85db1a4912b51'
                            source_artifact: '7bdc2db6804f4365801a6d65d74239eb'
                        }
                    },
                ]
            }
        }
    }
}
