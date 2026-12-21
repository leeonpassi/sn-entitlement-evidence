import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    assistant: {
                        table: 'sn_aia_agent'
                        id: 'a146bd27dc7e411291970b959b02141a'
                    }
                    'assistant-access': {
                        table: 'sys_security_acl'
                        id: 'ca88023c8a944c40845f64850d7cd889'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '40cd0d6b134b40fe9e0b2fa9f48881fa'
                    }
                    decide: {
                        table: 'sys_ws_operation'
                        id: 'cb4725e3a436484d9eea349de7b045cd'
                    }
                    'decision-api': {
                        table: 'sys_ws_definition'
                        id: 'eb105bb0a049492e94499ec8dc40110c'
                    }
                    'decision-lookup': {
                        table: 'sys_script_include'
                        id: '6f79988dca4149cf9e2c4f03b33f8b69'
                    }
                    dispatch: {
                        table: 'sys_script'
                        id: 'f95da87e5d8c47acae31d7c117146431'
                    }
                    engine: {
                        table: 'sys_script_include'
                        id: '3ed10db93fb744fba96b502768edc408'
                    }
                    gateway: {
                        table: 'sys_rest_message'
                        id: '512ce87e03044dd2a02c2fe6a9c771bd'
                    }
                    initialize: {
                        table: 'sys_script'
                        id: 'abb97bb737604d80847a7e1d6195acb5'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'ca370ef78886466f8bc535792ae40f7d'
                    }
                    launch: {
                        table: 'sys_app_module'
                        id: 'fea71e482f8d43f99f35796159283486'
                    }
                    list: {
                        table: 'sys_app_module'
                        id: '4252d9ae26a246039ca2202eea68aaa7'
                    }
                    lookup: {
                        table: 'sys_ws_operation'
                        id: '2001097be46b4d619c8b5eb923378afe'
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
                    protocol: {
                        table: 'sys_ws_operation'
                        id: '042767a23e4444aa921cb82c38fc4aab'
                    }
                    'review-create': {
                        table: 'sys_security_acl'
                        id: '955ae7b5ba4c40428d5b7d02c23bcf0b'
                    }
                    'review-delete': {
                        table: 'sys_security_acl'
                        id: '6ed5e706c924499480865f6f9f503b4f'
                    }
                    'review-read': {
                        table: 'sys_security_acl'
                        id: '4d8d9ff8365d444b97554eee0a7b160e'
                    }
                    'review-write': {
                        table: 'sys_security_acl'
                        id: '68de69a89e8f4f05ae1067ec6012799d'
                    }
                    'run-create': {
                        table: 'sys_security_acl'
                        id: 'f12cb27c5c9b4b0bba86e35890452f4c'
                    }
                    'run-delete': {
                        table: 'sys_security_acl'
                        id: 'b30bab7b211246a6a16c062c4ebbd4c1'
                    }
                    'run-read': {
                        table: 'sys_security_acl'
                        id: '9c84d51ffeff434aa039204f73ec989d'
                    }
                    'run-write': {
                        table: 'sys_security_acl'
                        id: 'c86da968cd194453878214f8765ca46e'
                    }
                    src_server_agent_server_js: {
                        table: 'sys_module'
                        id: 'f085cd3030d64ccaa686bd41d3da82e5'
                    }
                    src_server_DecisionLookup_server_js: {
                        table: 'sys_module'
                        id: '54aef1df9c454c849f6df16aecd4d3f7'
                    }
                    src_server_dispatch_server_js: {
                        table: 'sys_module'
                        id: '917883792b3f45f0950c497eea6b8e23'
                    }
                    src_server_engine_server_js: {
                        table: 'sys_module'
                        id: '083b6bf26ed24b078d4247f788f10294'
                    }
                    src_server_lookup_server_js: {
                        table: 'sys_module'
                        id: 'aad2db18ba864f09b562f87a30f9704e'
                    }
                    src_server_mcp_server_js: {
                        table: 'sys_module'
                        id: 'b4bc9145ceb44dedb759b0badf3e95cb'
                    }
                    src_server_run_server_js: {
                        table: 'sys_module'
                        id: '6532daf7e7ef482ca2b39144e9e803d1'
                    }
                    submit: {
                        table: 'sys_security_acl'
                        id: 'a6a73a56e7f64e5ca878cf2fb475c531'
                    }
                    workflow: {
                        table: 'sn_aia_usecase'
                        id: '23cb2725f60849c2b35d264f8afb4a85'
                    }
                    'workflow-access': {
                        table: 'sys_security_acl'
                        id: '5344e1e262af4455bd6cfcd7c5aff475'
                    }
                }
                composite: [
                    {
                        table: 'sys_documentation'
                        id: '0ce9b20550144fd4bafef32fcf5f8b43'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                            element: 'reviewer_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '13d190dea73a470e94f6649b97c9a48a'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'key_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1d0b626d1f734523b00be13844a1cd7d'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '223947e2fca04ea9a1c78618c7393f2a'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '249af18ca3784c33b9122c959640860f'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '27185873f2944c13a4f3562fed89efde'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                        }
                    },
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
                        table: 'sys_documentation'
                        id: '3024e9edbcd8454c80d908987be8351d'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                            element: 'verdict'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: '30de99aef41849ec99833603b443fafa'
                        key: {
                            agent: 'a146bd27dc7e411291970b959b02141a'
                            team: {
                                id: '61f600dda5644f42bee2bcf88910d7eb'
                                key: {
                                    name: 'Entitlement Evidence Reviewers'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '334d7abc486548408a4e284a1ef643a9'
                        key: {
                            target_id: 'a146bd27dc7e411291970b959b02141a'
                            version_name: 'Evidence policy'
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
                        table: 'sys_dictionary'
                        id: '4345e6d497b8440693b55713a79986ce'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                            element: 'verdict'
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
                        table: 'sn_aia_usecase_config_override'
                        id: '544f194e52074ad399e2d3331a5dcbe4'
                        key: {
                            usecase_configuration: '23cb2725f60849c2b35d264f8afb4a85'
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
                        id: '5f846900657e42a8a67a9db1858a5b34'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'result_json'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '61f600dda5644f42bee2bcf88910d7eb'
                        key: {
                            name: 'Entitlement Evidence Reviewers'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '61fad83f7940474c9b125e2b959c9cf5'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'snapshot'
                            language: 'en'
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
                        table: 'sys_dictionary'
                        id: '63bd272125a845f9a7c262ab69df4c30'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'key_id'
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
                        table: 'sys_security_acl_role'
                        id: '7378cbfe40894f4ab89e726ee6fb5fa5'
                        key: {
                            sys_security_acl: '5344e1e262af4455bd6cfcd7c5aff475'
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
                        id: '7b6c63cd9190494a853010203bd90a0b'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'owner_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7bd49122a5e342c7bd5490f0e3c65768'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '848662906455410dbeb8836810a7450d'
                        key: {
                            agent: 'a146bd27dc7e411291970b959b02141a'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '889df72b973f476a83e4e418c3271391'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                            element: 'reviewer_id'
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
                        table: 'sys_dictionary'
                        id: '9ac000bdf8b74c92b763a0cce3f39815'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'snapshot'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9f0f244dbffd47a3b0a3979a551b9c52'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'result_json'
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
                        table: 'sys_security_acl_role'
                        id: 'a6694ef6edad4c13900e60e16f41e116'
                        key: {
                            sys_security_acl: 'ca370ef78886466f8bc535792ae40f7d'
                            sys_user_role: {
                                id: 'f2b83164e98c4709b88a5f6f1183025a'
                                key: {
                                    name: 'x_snc_lp_entitle.reviewer'
                                }
                            }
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
                        table: 'sn_aia_agent_config'
                        id: 'aea1a1838e5245fc9b1b6ea5c409aaa6'
                        key: {
                            agent: 'a146bd27dc7e411291970b959b02141a'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'af442eb62dee46e1b51d53de5e28de31'
                        key: {
                            target_id: '23cb2725f60849c2b35d264f8afb4a85'
                            version_name: 'Read-only analysis'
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
                        table: 'sn_aia_tool'
                        id: 'bb0cd0e992b64021b10ad14b68b307fd'
                        key: {
                            name: 'x_snc_lp_entitle_evaluate'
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
                        table: 'sys_agent_access_role_configuration'
                        id: 'c23ed519f28b4c36b9d2ffb85c70c75d'
                        key: {
                            agent: '23cb2725f60849c2b35d264f8afb4a85'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c5301733141b4cbfbbbe708fab21110f'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'owner_id'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'd0842121b50342858412feef32989629'
                        key: {
                            agent: 'a146bd27dc7e411291970b959b02141a'
                            tool: 'bb0cd0e992b64021b10ad14b68b307fd'
                            name: 'x_snc_lp_entitle_evaluate'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd1c9bd67109b479fbaca45b1cb69b550'
                        key: {
                            sys_security_acl: 'ca88023c8a944c40845f64850d7cd889'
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
                        id: 'd2c8907e70bd4fe8be5f1c4597454240'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                            element: 'run_id'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ea3667e59fe34612ad6e872fb3ebc4dd'
                        key: {
                            name: 'x_snc_lp_entitle_run'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ec65f6c9f85349d4971da24c17f121d8'
                        key: {
                            sys_security_acl: 'ca370ef78886466f8bc535792ae40f7d'
                            sys_user_role: {
                                id: '341f60340f7e442595a54986f6a1cc3d'
                                key: {
                                    name: 'x_snc_lp_entitle.requester'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ec84243376564690b4ea365f8aba28ec'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                            element: 'run_id'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'f2b83164e98c4709b88a5f6f1183025a'
                        key: {
                            name: 'x_snc_lp_entitle.reviewer'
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
                        table: 'sys_db_object'
                        id: 'f8c671239aa6433ea0478c6a820570f2'
                        key: {
                            name: 'x_snc_lp_entitle_review'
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
                        table: 'sys_dictionary'
                        id: 'f9fc7a37bad341f89efc1de7bf359207'
                        key: {
                            name: 'x_snc_lp_entitle_review'
                            element: 'NULL'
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
