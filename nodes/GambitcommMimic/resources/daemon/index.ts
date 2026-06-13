import type { INodeProperties } from 'n8n-workflow';

export const daemonDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					]
				}
			},
			"options": [
				{
					"name": "Cfg New",
					"value": "Cfg New",
					"action": "Clear the lab configuration.",
					"description": "Clear the lab configuration.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/clear/{{$parameter[\"firstAgentNum\"]}}/{{$parameter[\"lastAgentNum\"]}}"
						}
					}
				},
				{
					"name": "Get Active Data List",
					"value": "Get Active Data List",
					"action": "The list of {agentnum {statistics}} for agents that are currently active and whose statistics have changed since the last invocation of this command.",
					"description": "This list is guaranteed to be sorted into increasing order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/active_data_list"
						}
					}
				},
				{
					"name": "Get Active List",
					"value": "Get Active List",
					"action": "The list of {agentnum} that are currently active (running or paused).",
					"description": "This list is guaranteed to be sorted into increasing order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/active_list"
						}
					}
				},
				{
					"name": "Get Cfgfile",
					"value": "Get Cfgfile",
					"action": "The currently loaded lab configuration file for the particular user.",
					"description": "In the case of multi-user access this command returns a different configuration file loaded for each user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/cfgfile"
						}
					}
				},
				{
					"name": "Get Cfg File Changed",
					"value": "Get Cfg File Changed",
					"action": "This predicate indicates if the currently loaded agent configuration file has changed.",
					"description": "Whether the loaded agent configuration file has changed since the last time this predicate was queried. This allows for a client to detect agent configuration changes and to synchronize those changes from the MIMIC daemon.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/cfgfile_changed"
						}
					}
				},
				{
					"name": "Get Changed Config List",
					"value": "Get Changed Config List",
					"action": "The list of {agentnum} for which a configurable parameter changed.",
					"description": "This list contains at most 5000 agent(s), and is guaranteed to be sorted into increasing order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/changed_config_list"
						}
					}
				},
				{
					"name": "Get Changed State List",
					"value": "Get Changed State List",
					"action": "The list of {agentnum state} for which the state changed.",
					"description": "This list contains at most 5000 agent(s), and is guaranteed to be sorted into increasing order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/changed_state_list"
						}
					}
				},
				{
					"name": "Get Clients",
					"value": "Get Clients",
					"action": "The number of clients currently connected to the daemon.",
					"description": "The number of clients currently connected to the daemon.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/clients"
						}
					}
				},
				{
					"name": "Get Configured List",
					"value": "Get Configured List",
					"action": "The list of {agentnum} that are currently configured.",
					"description": "This list is guaranteed to be sorted into increasing order.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/configured_list"
						}
					}
				},
				{
					"name": "Get Interfaces",
					"value": "Get Interfaces",
					"action": "The set of network interfaces that can be used for simulations.",
					"description": "The set of network interfaces that can be used for simulations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/interfaces"
						}
					}
				},
				{
					"name": "Get Last",
					"value": "Get Last",
					"action": "The last configured agent instance.",
					"description": "The last configured agent instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/last"
						}
					}
				},
				{
					"name": "Get Log",
					"value": "Get Log",
					"action": "The current log file for the Simulator.",
					"description": "The current log file for the Simulator.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/log"
						}
					}
				},
				{
					"name": "Get Max",
					"value": "Get Max",
					"action": "The maximum number of agent instances.",
					"description": "The maximum number of agent instances.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/max"
						}
					}
				},
				{
					"name": "Get Netaddr",
					"value": "Get Netaddr",
					"action": "The network address of the host where the MIMIC simulator is running.",
					"description": "The network address of the host where the MIMIC simulator is running.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/netaddr"
						}
					}
				},
				{
					"name": "Get Netdev",
					"value": "Get Netdev",
					"action": "The default network device to be used for agent addresses.",
					"description": "The default network device to be used for agent addresses if the interface is not explicitly specified for an agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/netdev"
						}
					}
				},
				{
					"name": "Get Product",
					"value": "Get Product",
					"action": "The product number that is licensed.",
					"description": "The product number that is licensed.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/product"
						}
					}
				},
				{
					"name": "Get Daemon Protocols",
					"value": "Get Daemon Protocols",
					"action": "The set of protocols supported by the Simulator.",
					"description": "The set of protocols supported by the Simulator.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/protocols"
						}
					}
				},
				{
					"name": "Get Return",
					"value": "Get Return",
					"action": "The return mode.",
					"description": "The OpenAPI daemon operates in two modes, nocatch, where error returns from MIMIC operations return error; or catch, where the TCL catch semantics are used (these are similar to C++ exceptions)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/return"
						}
					}
				},
				{
					"name": "Get Version",
					"value": "Get Version",
					"action": "The version of the MIMIC command interface.",
					"description": "The version of the MIMIC command interface.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/get/version"
						}
					}
				},
				{
					"name": "Cfg Load",
					"value": "Cfg Load",
					"action": "Load the lab configuration file file.",
					"description": "Load agents in cfgFile from firstAgentNum to lastAgentNum on startAgentNum of current configuration",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/load/{{$parameter[\"cfgFile\"]}}/{{$parameter[\"firstAgentNum\"]}}/{{$parameter[\"lastAgentNum\"]}}/{{$parameter[\"startAgentNum\"]}}"
						}
					}
				},
				{
					"name": "Mget Info",
					"value": "Mget Info",
					"action": "Get multiple sets of information about MIMIC, where infoArray is one of the parameters defined in the mimic get command.",
					"description": "Get multiple sets of information about MIMIC, where infoArray is one of the parameters defined in the mimic get command.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/mget/{{$parameter[\"infoArray\"]}}"
						}
					}
				},
				{
					"name": "Cfg Save",
					"value": "Cfg Save",
					"action": "Save the lab configuration.",
					"description": "Save the lab configuration.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/save"
						}
					}
				},
				{
					"name": "Cfg Saveas",
					"value": "Cfg Saveas",
					"action": "Save the lab configuration in file.",
					"description": "Save the lab configuration in file.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/saveas/{{$parameter[\"cfgFile\"]}}/{{$parameter[\"firstAgentNum\"]}}/{{$parameter[\"lastAgentNum\"]}}"
						}
					}
				},
				{
					"name": "Set Log",
					"value": "Set Log",
					"action": "The current log file for the Simulator.",
					"description": "The current log file for the Simulator.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/set/log"
						}
					}
				},
				{
					"name": "Set Netdev",
					"value": "Set Netdev",
					"action": "The network address of the host where the MIMIC simulator is running.",
					"description": "The network address of the host where the MIMIC simulator is running.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/set/netdev"
						}
					}
				},
				{
					"name": "Store Save",
					"value": "Store Save",
					"action": "This operation flushes all global objects which need to be made persistent to disk.",
					"description": "The MIMIC daemon caches persistent objects and their changes, and writes them to disk at program termination. If it were to crash, these changes would be lost. This operation allows to checkpoint the cache, ie. write changes to persistent objects to disk. To save the lab configuration with per-agent persistent information the mimic save operation needs to be used.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/set/persistent"
						}
					}
				},
				{
					"name": "Start All Agents",
					"value": "Start All Agents",
					"action": "Start MIMIC.",
					"description": "Start MIMIC.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/start"
						}
					}
				},
				{
					"name": "Stop All Agents",
					"value": "Stop All Agents",
					"action": "Stop MIMIC.",
					"description": "Stop MIMIC.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/stop"
						}
					}
				},
				{
					"name": "Store Exists",
					"value": "Store Exists",
					"action": "This command can be used as a predicate to ascertain the existence of a given variable.",
					"description": "It returns \"1\" if the variable exists, else \"0\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/store/exists/{{$parameter[\"var\"]}}"
						}
					}
				},
				{
					"name": "Store Get",
					"value": "Store Get",
					"action": "Fetches the value associated with a variable.",
					"description": "The value will be returned as a string (like all Tcl values).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/store/get/{{$parameter[\"var\"]}}"
						}
					}
				},
				{
					"name": "Store List",
					"value": "Store List",
					"action": "This command will return the list of variables in the said scope.",
					"description": "The list will be a Tcl format list with curly braces \"{}\" around each list element. These elements in turn are space separated.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/store/list"
						}
					}
				},
				{
					"name": "Store Lreplace",
					"value": "Store Lreplace",
					"action": "These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.",
					"description": "These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/store/lreplace/{{$parameter[\"var\"]}}/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "Store Persists",
					"value": "Store Persists",
					"action": "This command can be used as a predicate to ascertain the persistence of a given variable.",
					"description": "It returns \"1\" if the variable is persistent, else \"0\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/store/persists/{{$parameter[\"var\"]}}"
						}
					}
				},
				{
					"name": "Store Set",
					"value": "Store Set",
					"action": "Set the variable store for the global storage",
					"description": "Persist 1 means persistent , 0 means non-persistent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/store/set/{{$parameter[\"var\"]}}/{{$parameter[\"persist\"]}}"
						}
					}
				},
				{
					"name": "Store Unset",
					"value": "Store Unset",
					"action": "Deletes a variable which is currently defined.",
					"description": "This will cleanup persistent variables if needed",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/store/unset/{{$parameter[\"var\"]}}"
						}
					}
				},
				{
					"name": "Terminate",
					"value": "Terminate",
					"action": "Terminate the MIMIC daemon.",
					"description": "Terminate the MIMIC daemon.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/terminate"
						}
					}
				},
				{
					"name": "Add Daemon Timer Script",
					"value": "Add Daemon Timer Script",
					"action": "Add a new timer script to be executed at specified interval (in msec) with the specified argument.",
					"description": "Add a new timer script to be executed at specified interval (in msec) with the specified argument.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/timer/script/add/{{$parameter[\"script\"]}}/{{$parameter[\"interval\"]}}/{{$parameter[\"arg\"]}}"
						}
					}
				},
				{
					"name": "Del Daemon Timer Script",
					"value": "Del Daemon Timer Script",
					"action": "Remove a timer script from the execution list.",
					"description": "The first scheduled script that matches the script name, and optionally the interval and argument will be deleted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/timer/script/delete/{{$parameter[\"script\"]}}/{{$parameter[\"interval\"]}}/{{$parameter[\"arg\"]}}"
						}
					}
				},
				{
					"name": "List Daemon Timer Scripts",
					"value": "List Daemon Timer Scripts",
					"action": "List the timer scripts currently running along with the their intervals.",
					"description": "The command mimic timer script list lists global timer scripts, the command /mimic/timer/script/{agentNum}/list is the per-agent equivalent NOTE Global timer scripts run globally but within them you can address individual agents using {agentNum}. To schedule timerscripts for an individual agent, use /mimic/timer/script/{agentNum}.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/timer/script/list"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /mimic/clear/{firstAgentNum}/{lastAgentNum}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg New"
					]
				}
			}
		},
		{
			"displayName": "First Agent Num",
			"name": "firstAgentNum",
			"required": true,
			"description": "Agent number to start clearing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg New"
					]
				}
			}
		},
		{
			"displayName": "Last Agent Num",
			"name": "lastAgentNum",
			"required": true,
			"description": "Agent number to end the clearing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg New"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg New"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/active_data_list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Active Data List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Active Data List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/active_list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Active List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Active List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/cfgfile",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Cfgfile"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Cfgfile"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/cfgfile_changed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Cfg File Changed"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Cfg File Changed"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/changed_config_list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Changed Config List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Changed Config List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/changed_state_list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Changed State List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Changed State List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/clients",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Clients"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Clients"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/configured_list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Configured List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Configured List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/interfaces",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Interfaces"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Interfaces"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/last",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Last"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Last"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/log",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Log"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Log"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/max",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Max"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Max"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/netaddr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Netaddr"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Netaddr"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/netdev",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Netdev"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Netdev"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/product",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Product"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Product"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/protocols",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Daemon Protocols"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Daemon Protocols"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/return",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Return"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Return"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/get/version",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Version"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Get Version"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/load/{cfgFile}/{firstAgentNum}/{lastAgentNum}/{startAgentNum}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Load"
					]
				}
			}
		},
		{
			"displayName": "Cfg File",
			"name": "cfgFile",
			"required": true,
			"description": "MIMIC agent configuration file to load",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Load"
					]
				}
			}
		},
		{
			"displayName": "First Agent Num",
			"name": "firstAgentNum",
			"required": true,
			"description": "Agent number in cfgFile to start the loading",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Load"
					]
				}
			}
		},
		{
			"displayName": "Last Agent Num",
			"name": "lastAgentNum",
			"required": true,
			"description": "Agent number in cfgFile to end the loading",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Load"
					]
				}
			}
		},
		{
			"displayName": "Start Agent Num",
			"name": "startAgentNum",
			"required": true,
			"description": "Agent number in current configuration to start placing the new agents",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Load"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Load"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/mget/{infoArray}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Mget Info"
					]
				}
			}
		},
		{
			"displayName": "Info Array",
			"name": "infoArray",
			"required": true,
			"description": "Multiple strings of info.",
			"default": "[\n  null\n]",
			"type": "json",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Mget Info"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Mget Info"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/save",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Save"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Save"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/saveas/{cfgFile}/{firstAgentNum}/{lastAgentNum}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Saveas"
					]
				}
			}
		},
		{
			"displayName": "Cfg File",
			"name": "cfgFile",
			"required": true,
			"description": "MIMIC agent configuration file to save",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Saveas"
					]
				}
			}
		},
		{
			"displayName": "First Agent Num",
			"name": "firstAgentNum",
			"required": true,
			"description": "Agent number in cfgFile to start the loading",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Saveas"
					]
				}
			}
		},
		{
			"displayName": "Last Agent Num",
			"name": "lastAgentNum",
			"required": true,
			"description": "Agent number in cfgFile to end the loading",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Saveas"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Cfg Saveas"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/set/log",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Set Log"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/set/log<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Set Log"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Set Log"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/set/netdev",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Set Netdev"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Set Netdev"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/set/persistent",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Save"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Save"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Start All Agents"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Start All Agents"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Stop All Agents"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Stop All Agents"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/store/exists/{var}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Exists"
					]
				}
			}
		},
		{
			"displayName": "Var",
			"name": "var",
			"required": true,
			"description": "Variable name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Exists"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Exists"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/store/get/{var}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Get"
					]
				}
			}
		},
		{
			"displayName": "Var",
			"name": "var",
			"required": true,
			"description": "Variable name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Get"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Get"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/store/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store List"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store List"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/store/lreplace/{var}/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Lreplace"
					]
				}
			}
		},
		{
			"displayName": "Var",
			"name": "var",
			"required": true,
			"description": "Variable name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Lreplace"
					]
				}
			}
		},
		{
			"displayName": "Index",
			"name": "index",
			"required": true,
			"description": "Index",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Lreplace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/store/lreplace/{var}/{index}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Lreplace"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Lreplace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/store/persists/{var}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Persists"
					]
				}
			}
		},
		{
			"displayName": "Var",
			"name": "var",
			"required": true,
			"description": "Variable name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Persists"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Persists"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/store/set/{var}/{persist}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Set"
					]
				}
			}
		},
		{
			"displayName": "Var",
			"name": "var",
			"required": true,
			"description": "Variable name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Set"
					]
				}
			}
		},
		{
			"displayName": "Persist",
			"name": "persist",
			"required": true,
			"description": "Persistent setting",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Set"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/store/set/{var}/{persist}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Set"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Set"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/store/unset/{var}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Unset"
					]
				}
			}
		},
		{
			"displayName": "Var",
			"name": "var",
			"required": true,
			"description": "Variable name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Unset"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Store Unset"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/terminate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Terminate"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Terminate"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/timer/script/add/{script}/{interval}/{arg}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Add Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Script",
			"name": "script",
			"required": true,
			"description": "Script name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Add Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Interval",
			"name": "interval",
			"required": true,
			"description": "Interval in msec",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Add Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Arg",
			"name": "arg",
			"required": true,
			"description": "Arguments to the script",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Add Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Add Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/timer/script/delete/{script}/{interval}/{arg}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Del Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Script",
			"name": "script",
			"required": true,
			"description": "Script name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Del Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Interval",
			"name": "interval",
			"required": true,
			"description": "Interval in msec",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Del Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Arg",
			"name": "arg",
			"required": true,
			"description": "Arguments to the script",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Del Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"Del Daemon Timer Script"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/timer/script/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"List Daemon Timer Scripts"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Daemon"
					],
					"operation": [
						"List Daemon Timer Scripts"
					]
				}
			}
		},
];
