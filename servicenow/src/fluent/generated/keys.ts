import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '40cd0d6b134b40fe9e0b2fa9f48881fa'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: 'f95da87e5d8c47acae31d7c117146431'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '512ce87e03044dd2a02c2fe6a9c771bd'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: 'abb97bb737604d80847a7e1d6195acb5'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: 'fea71e482f8d43f99f35796159283486'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '4252d9ae26a246039ca2202eea68aaa7'
                    }
                    menu: {
                        table: 'sys_app_application'
                        id: '879dc6517ad44f94b78809e87ac8142f'
                    }
                    'no-delete': {
                        table: 'sys_security_acl'
                        id: '519fd97863aa45b7a67e1f93ae6afd97'
                    }
                    'no-edit': {
                        table: 'sys_security_acl'
                        id: '127758d1bd774a488e17cd9bf842cd3b'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: '6bd86ed02a46461bbcdb75fa1102017c'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '4f60264d72c347ee9c3a86323f663e64'
                    }
                    'page-access': {
                        table: 'sys_security_acl'
                        id: '220eea0f8dd94776a1218959482321cd'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: '917883792b3f45f0950c497eea6b8e23'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: 'a6a73a56e7f64e5ca878cf2fb475c531'
                    }
                }
                composite: [
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '2b9d47b3bf9a4dfdb3a8ed3fef5edcd2'
                        key: {
                            application_file: 'a72291d003334c839096614adf5c51d2'
                            source_artifact: 'fa51104df82d416c96f4649a82c71e7e'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2d33d41248eb48008aa5deefb3b0c1e5'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'outcome'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2da80206cc5a44078a98078f2942dc28'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'stage'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '341f60340f7e442595a54986f6a1cc3d'
                        key: {
                            name: 'x_snc_lp_entitle.requester'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4606d044ae6b425cbfff5aa631de4d35'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '504b56fd96de4b15a8b64c362a3ae942'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5ef84b3de659487c9f684db77f18b152'
                        key: {
                            sys_security_acl: 'a6a73a56e7f64e5ca878cf2fb475c531'
                            sys_user_role: {
                                id: '341f60340f7e442595a54986f6a1cc3d'
                                key: {
                                    name: 'x_snc_lp_entitle.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6252c4aeb6ea41eab59dfe1aaf3c9767'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'stage'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '655407c430bf4db8916aa9df4db0a3bf'
                        key: {
                            name: 'x_snc_lp_entitle/vendor-react-dom--37d902c4.js.map'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6ecdc09295c24337a0049adf3b77e443'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'outcome'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9099112ac7864c9c9f090f082c351eb9'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'trace_id'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93bf1300c7344f3484df0876f62533cc'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '94042eee0fe246a0b9a4984081473d2b'
                        key: {
                            application_file: 'b0dac88dbf3340318d332b6f7e174622'
                            source_artifact: 'fa51104df82d416c96f4649a82c71e7e'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a574eafcb5214c15b4ba50e59dd0e1c3'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'trace_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'a72291d003334c839096614adf5c51d2'
                        key: {
                            name: 'x_snc_lp_entitle/main.js.map'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'aa47158350ae4dbf9e7dda4459bd1f29'
                        key: {
                            name: 'x_snc_lp_entitle/main'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'b0dac88dbf3340318d332b6f7e174622'
                        key: {
                            name: 'x_snc_lp_entitle/vendor-react-dom--37d902c4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b17164dcd0f24811bad81c071421f3f4'
                        key: {
                            sys_security_acl: '220eea0f8dd94776a1218959482321cd'
                            sys_user_role: {
                                id: '341f60340f7e442595a54986f6a1cc3d'
                                key: {
                                    name: 'x_snc_lp_entitle.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b1e020e03bca4b71894d02314fdb9438'
                        key: {
                            application_file: 'bc7f4e00b6ea40daa2fec9cfcdb22e24'
                            source_artifact: 'fa51104df82d416c96f4649a82c71e7e'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b30a2e37e2274336a6381018f6b9e787'
                        key: {
                            sys_security_acl: '6bd86ed02a46461bbcdb75fa1102017c'
                            sys_user_role: {
                                id: '341f60340f7e442595a54986f6a1cc3d'
                                key: {
                                    name: 'x_snc_lp_entitle.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'b5328a82f6704c3da6293f99fe00f787'
                        key: {
                            application_file: '655407c430bf4db8916aa9df4db0a3bf'
                            source_artifact: 'fa51104df82d416c96f4649a82c71e7e'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'bc7f4e00b6ea40daa2fec9cfcdb22e24'
                        key: {
                            endpoint: 'x_snc_lp_entitle_workbench.do'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'bcc767e7fb27404dbe2d5e9765d73949'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'c0d2855aab8d423388a33f6853fefb41'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                        }
                    },
                    {
                        table: 'sys_rest_message_fn'
                        id: 'c16a79f7997140f5b5b8e5bb19a287e8'
                        key: {
                            rest_message: '512ce87e03044dd2a02c2fe6a9c771bd'
                            function_name: 'submit'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f58bc92644e743e68e9cca745b9e0dfb'
                        key: {
                            name: 'x_snc_lp_entitle_request'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: 'f960852e627645f09242c8246d3269b8'
                        key: {
                            application_file: 'aa47158350ae4dbf9e7dda4459bd1f29'
                            source_artifact: 'fa51104df82d416c96f4649a82c71e7e'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'fa51104df82d416c96f4649a82c71e7e'
                        key: {
                            name: 'x_snc_lp_entitle_workbench.do - BYOUI Files'
                        }
                    },
                ]
            }
        }
    }
}
