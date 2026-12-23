import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '291811dc71e657608ad52d7c715bcd48': {
                        table: 'sn_aia_usecase'
                        id: '291811dc71e657608ad52d7c715bcd48'
                    }
                    '88966b1cf8855b469397e32b803831c9': {
                        table: 'sn_aia_agent'
                        id: '88966b1cf8855b469397e32b803831c9'
                    }
                    'agent-access': {
                        table: 'sys_security_acl'
                        id: '45196a855c164504bc8a004a60aa45f5'
                    }
                    api: {
                        table: 'sys_ws_definition'
                        id: '8f8f254f65cb4ad7aa63245710e54c6e'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: 'ca8662f03a104d758e35ea28c93e2ce1'
                    }
                    'deny-create': {
                        table: 'sys_security_acl'
                        id: '1e47e961f6b243ee9c874a15023f00cc'
                    }
                    'deny-delete': {
                        table: 'sys_security_acl'
                        id: 'de7aa6a64d9e4ccdb691ece8e5153fbb'
                    }
                    'deny-write': {
                        table: 'sys_security_acl'
                        id: '3d4057cf91be4254962c53ac055f3ff8'
                    }
                    'flow-access': {
                        table: 'sys_security_acl'
                        id: '961f06881c3c49ea9bd18da0b69619cd'
                    }
                    invoke: {
                        table: 'sys_security_acl'
                        id: 'dd6ad8b776e54bbfb3595977db5dd4f7'
                    }
                    nav: {
                        table: 'sys_app_application'
                        id: '74b7d3ebcaa746998c6e875778382f35'
                    }
                    open: {
                        table: 'sys_app_module'
                        id: 'aaa32e7d85dc4831a0b9c7c874f97bdf'
                    }
                    operate: {
                        table: 'sys_ws_operation'
                        id: 'e3a6e5963798413f8fc7542cf047c57e'
                    }
                    own: {
                        table: 'sys_security_acl'
                        id: 'fac45938199d42fca72a7efd29a5e614'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '0992e1c64adf44b7a22cdfab11d3ef6f'
                    }
                    page: {
                        table: 'sys_security_acl'
                        id: '0761e700ee174378958f616d6742c6fa'
                    }
                    src_server_brief_js: {
                        table: 'sys_module'
                        id: '09f1e48c5f034afc86d996cd54d04582'
                    }
                    src_server_inspect_js: {
                        table: 'sys_module'
                        id: '4bf41e7c5b724ab8a66c1d134ed596eb'
                    }
                    src_server_operate_js: {
                        table: 'sys_module'
                        id: 'e197f5b131fe47e2a62f73dcb4d8b4d3'
                    }
                }
                composite: [
                    {
                        table: 'sn_aia_tool'
                        id: '0cadb0a995c8492594c9296e699b7304'
                        key: {
                            name: 'x_snc_ai_entitle_inspect'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '100352abd4cf4719a3f870265a8cd916'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                        }
                    },
                    {
                        table: 'sn_aia_team'
                        id: '17ce25197f66485a8351e7c347260b8a'
                        key: {
                            name: 'Entitlement Evidence specialists'
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '1c1bf64859024758999a84de3a0e4f95'
                        key: {
                            agent: '88966b1cf8855b469397e32b803831c9'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '1d3bf78345e444beb50ef8d385f23835'
                        key: {
                            sys_security_acl: '961f06881c3c49ea9bd18da0b69619cd'
                            sys_user_role: {
                                id: '500fe05d2433491d819cc43b9d6b45e8'
                                key: {
                                    name: 'x_snc_ai_entitle.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: '1d87d15dc01b422db42b05829988d40c'
                        key: {
                            name: 'x_snc_ai_entitle/bundle'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1e721d90522947b793317e8552f85644'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'evidence'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2e68d15857ad4cd2a25d9ee3614081c5'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'rationale'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: '2f81a46c247745bba12941ab28fe971d'
                        key: {
                            endpoint: 'x_snc_ai_entitle_assist.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '317d142cc112464c950d73bfc7375349'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'disposition'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '33c8b596d99046ceb05f9a74a8e61382'
                        key: {
                            sys_security_acl: '45196a855c164504bc8a004a60aa45f5'
                            sys_user_role: {
                                id: '500fe05d2433491d819cc43b9d6b45e8'
                                key: {
                                    name: 'x_snc_ai_entitle.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '38dfd0480a3e4bca88fcbba2e56fa942'
                        key: {
                            application_file: '1d87d15dc01b422db42b05829988d40c'
                            source_artifact: 'd5b230193f034945a2a6080a6d378404'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '42d92c6bd21b48f1bc9db9df3430c4f5'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '452434df40874aeaa4072b3efcab4f2b'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'subject'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: '45cc0887d6ca4e36ab7dedacfc9ea521'
                        key: {
                            target_id: '88966b1cf8855b469397e32b803831c9'
                            version_name: 'Evidence review'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '500fe05d2433491d819cc43b9d6b45e8'
                        key: {
                            name: 'x_snc_ai_entitle.operator'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '657afca1b056406cb9adef33c2f048ef'
                        key: {
                            application_file: 'bfde0f6587be49dca9ed99627278dd13'
                            source_artifact: 'd5b230193f034945a2a6080a6d378404'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '68dc0eeb1e2c41008dd30569dcf0d89e'
                        key: {
                            sys_security_acl: '0761e700ee174378958f616d6742c6fa'
                            sys_user_role: {
                                id: '500fe05d2433491d819cc43b9d6b45e8'
                                key: {
                                    name: 'x_snc_ai_entitle.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_agent_access_role_configuration'
                        id: '6b329727af2942d1ae189206f465fa40'
                        key: {
                            agent: '291811dc71e657608ad52d7c715bcd48'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6b7786f8c0d94b679bd8cd1ece03bc7d'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'disposition'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '813d184f4c54405cb54e16562545f0b3'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'subject'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8245f874372e4de7accb62dd037eacd5'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact_m2m'
                        id: '8fa3300d2cb34a7495a904647aca9aa3'
                        key: {
                            application_file: '2f81a46c247745bba12941ab28fe971d'
                            source_artifact: 'd5b230193f034945a2a6080a6d378404'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ad2242dd18245f78f051cfe77e92d38'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'evidence'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: '9c20a70ff7e048cebb90f780873476f6'
                        key: {
                            agent: '88966b1cf8855b469397e32b803831c9'
                            tool: 'c52b82cef7244d7b937ebc400b713a7e'
                            name: 'x_snc_ai_entitle_brief'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'bfde0f6587be49dca9ed99627278dd13'
                        key: {
                            name: 'x_snc_ai_entitle/bundle.js.map'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c18ed52159264d7581c8bd13c72888eb'
                        key: {
                            sys_security_acl: 'dd6ad8b776e54bbfb3595977db5dd4f7'
                            sys_user_role: {
                                id: '500fe05d2433491d819cc43b9d6b45e8'
                                key: {
                                    name: 'x_snc_ai_entitle.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_version'
                        id: 'c2414c31f7c849ecb802b3bf721fe883'
                        key: {
                            target_id: '291811dc71e657608ad52d7c715bcd48'
                            version_name: 'Operator request'
                        }
                    },
                    {
                        table: 'sn_aia_tool'
                        id: 'c52b82cef7244d7b937ebc400b713a7e'
                        key: {
                            name: 'x_snc_ai_entitle_brief'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'c5f83e8e89234a80898c17501ae84c0e'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                        }
                    },
                    {
                        table: 'sn_glider_source_artifact'
                        id: 'd5b230193f034945a2a6080a6d378404'
                        key: {
                            name: 'x_snc_ai_entitle_assist.do - BYOUI Files'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de3d6537c4814f308c6f06b13fab745d'
                        key: {
                            name: 'x_snc_ai_entitle_case'
                            element: 'rationale'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ded0976477f94802b7e3bd9e5ef60154'
                        key: {
                            sys_security_acl: 'fac45938199d42fca72a7efd29a5e614'
                            sys_user_role: {
                                id: '500fe05d2433491d819cc43b9d6b45e8'
                                key: {
                                    name: 'x_snc_ai_entitle.operator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_usecase_config_override'
                        id: 'e059b347637842b6a679da092ad13009'
                        key: {
                            usecase_configuration: '291811dc71e657608ad52d7c715bcd48'
                        }
                    },
                    {
                        table: 'sn_aia_agent_tool_m2m'
                        id: 'e2985acf5c65499ab1f4c55d6c0f2a73'
                        key: {
                            agent: '88966b1cf8855b469397e32b803831c9'
                            tool: '0cadb0a995c8492594c9296e699b7304'
                            name: 'x_snc_ai_entitle_inspect'
                        }
                    },
                    {
                        table: 'sn_aia_team_member'
                        id: 'e98b30b689804634963c0414dcc6307b'
                        key: {
                            agent: '88966b1cf8855b469397e32b803831c9'
                            team: {
                                id: '17ce25197f66485a8351e7c347260b8a'
                                key: {
                                    name: 'Entitlement Evidence specialists'
                                }
                            }
                        }
                    },
                    {
                        table: 'sn_aia_agent_config'
                        id: 'f252a27677014ed88e223981f9d4ca39'
                        key: {
                            agent: '88966b1cf8855b469397e32b803831c9'
                        }
                    },
                ]
            }
        }
    }
}
