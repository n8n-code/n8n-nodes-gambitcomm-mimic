import type { INodeProperties } from 'n8n-workflow';

export const agentDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					]
				}
			},
			"options": [
				{
					"name": "New",
					"value": "New",
					"action": "Add an agent.",
					"description": "Add an agent.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/add/{{$parameter[\"IP\"]}}"
						}
					}
				},
				{
					"name": "From Add",
					"value": "From Add",
					"action": "Add a source address that the agent will accept messages from.",
					"description": "An empty ipaddress or 0.0.0.0 both imply any address. Similarly an empty port or 0 both imply any port. For agents with source-address-indexing enabled, messages which do not match any source address will be discarded with an ERROR message, similar to community string mismatches.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/from/add/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "From Del",
					"value": "From Del",
					"action": "delete a source address that the agent will accept messages from.",
					"description": "An empty ipaddress or 0.0.0.0 both imply any address. Similarly an empty port or 0 both imply any port. For agents with source-address-indexing enabled, messages which do not match any source address will be discarded with an ERROR message, similar to community string mismatches.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/from/delete/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "From List",
					"value": "From List",
					"action": "List the source addresses that the agent will accept messages from.",
					"description": "This in effect implements source-address-indexing, where 2 agents with the same address can be configured, each accepting messages from different management stations.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/from/list"
						}
					}
				},
				{
					"name": "Get Changed",
					"value": "Get Changed",
					"action": "has the agent value space changed?",
					"description": "has the agent value space changed?",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/changed"
						}
					}
				},
				{
					"name": "Get Config Changed",
					"value": "Get Config Changed",
					"action": "has the lab configuration changed?",
					"description": "has the lab configuration changed?",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/config_changed"
						}
					}
				},
				{
					"name": "Get Delay",
					"value": "Get Delay",
					"action": "one-way transit delay in msec.",
					"description": "The minimum granularity is 10 msec.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/delay"
						}
					}
				},
				{
					"name": "Get Drops",
					"value": "Get Drops",
					"action": "drop rate (every N-th PDU). 0 means no drops.",
					"description": "drop rate (every N-th PDU). 0 means no drops.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/drops"
						}
					}
				},
				{
					"name": "Get Host",
					"value": "Get Host",
					"action": "host address of the agent.",
					"description": "Currently, only IPv4 addresses are allowed as the main address of the agent, but both IPv4 and IPv6 addresses are allowed as IP aliases for the agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/host"
						}
					}
				},
				{
					"name": "Get Inform Timeout",
					"value": "Get Inform Timeout",
					"action": "timeout in seconds for retransmitting INFORM PDUs.",
					"description": "The agent will retransmit INFORM PDUs at this interval until it has received a reply from the manager.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/inform_timeout"
						}
					}
				},
				{
					"name": "Get Interface",
					"value": "Get Interface",
					"action": "network interface card for the agent.",
					"description": "network interface card for the agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/interface"
						}
					}
				},
				{
					"name": "Get Mask",
					"value": "Get Mask",
					"action": "subnet mask of the agent.",
					"description": "subnet mask of the agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/mask"
						}
					}
				},
				{
					"name": "Get Mibs",
					"value": "Get Mibs",
					"action": "set of MIBs, simulations and scenarios",
					"description": "set of MIBs, simulations and scenarios",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/mibs"
						}
					}
				},
				{
					"name": "Get Number Starts",
					"value": "Get Number Starts",
					"action": "number of starts for the agent.",
					"description": "This count is incremented each time an agent starts. It affects the SNMPv3 EngineBoots parameter.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/num_starts"
						}
					}
				},
				{
					"name": "Get Oiddir",
					"value": "Get Oiddir",
					"action": "MIB directory of the agent.",
					"description": "MIB directory of the agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/oiddir"
						}
					}
				},
				{
					"name": "Get Owner",
					"value": "Get Owner",
					"action": "owner of the agent.",
					"description": "owner of the agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/owner"
						}
					}
				},
				{
					"name": "Get Pdusize",
					"value": "Get Pdusize",
					"action": "maximum PDU size.",
					"description": "The limit for this configurable is 65536.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/pdusize"
						}
					}
				},
				{
					"name": "Get Port",
					"value": "Get Port",
					"action": "port number",
					"description": "port number",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/port"
						}
					}
				},
				{
					"name": "Get Privdir",
					"value": "Get Privdir",
					"action": "private directory of the agent.",
					"description": "private directory of the agent.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/privdir"
						}
					}
				},
				{
					"name": "Get Protocols",
					"value": "Get Protocols",
					"action": "protocols supported by agent",
					"description": "protocols supported by agent as an array of strings",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/protocol"
						}
					}
				},
				{
					"name": "Get Read Community",
					"value": "Get Read Community",
					"action": "read community string",
					"description": "read community string",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/read"
						}
					}
				},
				{
					"name": "Get Scen",
					"value": "Get Scen",
					"action": "first scenario name",
					"description": "first scenario name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/scen"
						}
					}
				},
				{
					"name": "Get Sim",
					"value": "Get Sim",
					"action": "first simulation name",
					"description": "first simulation name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/sim"
						}
					}
				},
				{
					"name": "Get Starttime",
					"value": "Get Starttime",
					"action": "relative start time",
					"description": "relative start time",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/start"
						}
					}
				},
				{
					"name": "Get Agent State",
					"value": "Get Agent State",
					"action": "current running state of the agent",
					"description": "0-Unknown 1-Running 2-Stopped 3-Halted 4-Paused 5-Deleted 6-Stopping",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/state"
						}
					}
				},
				{
					"name": "Get State Changed",
					"value": "Get State Changed",
					"action": "has the agent state changed?",
					"description": "has the agent state changed?",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/state_changed"
						}
					}
				},
				{
					"name": "Get Statistics",
					"value": "Get Statistics",
					"action": "current statistics of the agent instance",
					"description": "The statistics are returned as 64-bit decimal numbers for the following statistics, total, discarded, error, GET, GETNEXT, SET, GETBULK, trap, GET variables, GETNEXT variables, SET variables, GETBULK variables, INFORM sent, INFORM re-sent, INFORM timed out, INFORM acked, INFORM REPORT",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/statistics"
						}
					}
				},
				{
					"name": "Get Trace",
					"value": "Get Trace",
					"action": "SNMP PDU tracing",
					"description": "SNMP PDU tracing",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/trace"
						}
					}
				},
				{
					"name": "Get Validate",
					"value": "Get Validate",
					"action": "SNMP SET validation policy.",
					"description": "Is a bitmask in which with the following bits (from LSB) check for type, length, range, access",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/validate"
						}
					}
				},
				{
					"name": "Get Write Community",
					"value": "Get Write Community",
					"action": "write community string",
					"description": "write community string",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/get/write"
						}
					}
				},
				{
					"name": "Halt",
					"value": "Halt",
					"action": "Halt the current agent.",
					"description": "Halt the current agent.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/halt"
						}
					}
				},
				{
					"name": "Add Ipalias",
					"value": "Add Ipalias",
					"action": "Adds a new ipalias for the agent.",
					"description": "port defaults to 161 if not specified. mask defaults to the class-based network mask for the address. interface defaults to the default network interface.  If port is set to 0, the system will automatically select a port number. This is useful for client-mode protocols, such as TFTP or TOD. Upon start of an IP alias with a 0 (auto-assigned) port number, its port will change to contain the value of the selected system port.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/ipalias/add/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}/{{$parameter[\"mask\"]}}/{{$parameter[\"interface\"]}}"
						}
					}
				},
				{
					"name": "Del Ipalias",
					"value": "Del Ipalias",
					"action": "Deletes an existing ipalias from the agent.",
					"description": "port defaults to 161 if not specified.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/ipalias/delete/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "List Ipaliases",
					"value": "List Ipaliases",
					"action": "Lists all the additional ipaliases configured for the agent.",
					"description": "The agent host address (set with mimic agent set host) is not in this list, since it is already accessible separately with mimic agent get host.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/ipalias/list"
						}
					}
				},
				{
					"name": "Start Ipalias",
					"value": "Start Ipalias",
					"action": "Starts an existing ipalias for the agent.",
					"description": "port defaults to 161 if not specified.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/ipalias/start/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Status Ipalias",
					"value": "Status Ipalias",
					"action": "Returns the status (0=down, 1=up) of an existing ipalias for the agent.",
					"description": "port defaults to 161 if not specified.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/ipalias/status/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Stop Ipalias",
					"value": "Stop Ipalias",
					"action": "Stops an existing ipalias for the agent.",
					"description": "port defaults to 161 if not specified.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/ipalias/stop/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Pause Now",
					"value": "Pause Now",
					"action": "Pause the current agent.",
					"description": "Pause the current agent.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/pause"
						}
					}
				},
				{
					"name": "Protocol Get Config",
					"value": "Protocol Get Config",
					"action": "Returns the protocol's configuration.",
					"description": "Returns the protocol's configuration.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/{{$parameter[\"prot\"]}}/get/config"
						}
					}
				},
				{
					"name": "Reload",
					"value": "Reload",
					"action": "Reload the current agent.",
					"description": "This only works for halted agents. The net effect is the same as restarting an agent (ie. stop, start, halt), but without disconnecting the network (and thus existing connections).",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/reload"
						}
					}
				},
				{
					"name": "Agent Remove",
					"value": "Agent Remove",
					"action": "Remove the current agent.",
					"description": "For speed, this operation will complete asynchronously. The same synchronization considerations apply as in /mimic/agent/start.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/remove"
						}
					}
				},
				{
					"name": "Resume",
					"value": "Resume",
					"action": "Resume the current agent.",
					"description": "Resume the current agent.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/resume"
						}
					}
				},
				{
					"name": "Save",
					"value": "Save",
					"action": "Save agent MIB values.",
					"description": "Save agent MIB values.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/save"
						}
					}
				},
				{
					"name": "Set Delay",
					"value": "Set Delay",
					"action": "one-way transit delay in msec",
					"description": "The minimum granularity is 10 msec.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/delay/{{$parameter[\"delay\"]}}"
						}
					}
				},
				{
					"name": "Set Drops",
					"value": "Set Drops",
					"action": "drop rate (every N-th PDU)",
					"description": "0 means no drops",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/drops/{{$parameter[\"drops\"]}}"
						}
					}
				},
				{
					"name": "Set Host",
					"value": "Set Host",
					"action": "host address of the agent.",
					"description": "Currently, only IPv4 addresses are allowed as the main address of the agent, but both IPv4 and IPv6 addresses are allowed as IP aliases for the agent.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/host/{{$parameter[\"host\"]}}"
						}
					}
				},
				{
					"name": "Set Inform Timeout",
					"value": "Set Inform Timeout",
					"action": "timeout in seconds for retransmitting INFORM PDUs",
					"description": "The agent will retransmit INFORM PDUs at this interval until it has received a reply from the manager.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/inform_timeout/{{$parameter[\"inform_timeout\"]}}"
						}
					}
				},
				{
					"name": "Set Interface",
					"value": "Set Interface",
					"action": "network interface card for the agent",
					"description": "network interface card for the agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/interface/{{$parameter[\"interface\"]}}"
						}
					}
				},
				{
					"name": "Set Mask",
					"value": "Set Mask",
					"action": "subnet mask of the agent.",
					"description": "subnet mask of the agent.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/mask/{{$parameter[\"mask\"]}}"
						}
					}
				},
				{
					"name": "Set Mibs",
					"value": "Set Mibs",
					"action": "set of MIBs, simulations and scenarios",
					"description": "set of MIBs, simulations and scenarios",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/mibs"
						}
					}
				},
				{
					"name": "Set Oiddir",
					"value": "Set Oiddir",
					"action": "MIB directory of the agent.",
					"description": "MIB directory of the agent.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/oiddir/{{$parameter[\"oiddir\"]}}"
						}
					}
				},
				{
					"name": "Set Owner",
					"value": "Set Owner",
					"action": "owner of the agent",
					"description": "owner of the agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/owner/{{$parameter[\"owner\"]}}"
						}
					}
				},
				{
					"name": "Set Pdusize",
					"value": "Set Pdusize",
					"action": "maximum PDU size",
					"description": "The limit for this configurable is 65536",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/pdusize/{{$parameter[\"pdusize\"]}}"
						}
					}
				},
				{
					"name": "Set Port",
					"value": "Set Port",
					"action": "port number",
					"description": "port number",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/port/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Set Privdir",
					"value": "Set Privdir",
					"action": "private directory of the agent.",
					"description": "private directory of the agent.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/privdir/{{$parameter[\"privdir\"]}}"
						}
					}
				},
				{
					"name": "Set Protocols",
					"value": "Set Protocols",
					"action": "protocols supported by agent as a comma-separated list",
					"description": "protocols supported by agent as a comma-separated list",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/protocol"
						}
					}
				},
				{
					"name": "Set Read Community",
					"value": "Set Read Community",
					"action": "read community string",
					"description": "read community string",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/read/{{$parameter[\"read\"]}}"
						}
					}
				},
				{
					"name": "Set Starttime",
					"value": "Set Starttime",
					"action": "relative start time",
					"description": "relative start time",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/start/{{$parameter[\"start\"]}}"
						}
					}
				},
				{
					"name": "Set Trace",
					"value": "Set Trace",
					"action": "SNMP PDU tracing",
					"description": "SNMP PDU tracing",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/trace/{{$parameter[\"trace\"]}}"
						}
					}
				},
				{
					"name": "Set Validate",
					"value": "Set Validate",
					"action": "SNMP SET validation policy",
					"description": "Is a bitmask in which with the following bits (from LSB) check for type, length, range, access. A default value of 65535 does all validation checking.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/validate/{{$parameter[\"validate\"]}}"
						}
					}
				},
				{
					"name": "Set Write Community",
					"value": "Set Write Community",
					"action": "write community string",
					"description": "write community string",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/set/write/{{$parameter[\"write\"]}}"
						}
					}
				},
				{
					"name": "Start",
					"value": "Start",
					"action": "Start the current agent.",
					"description": "For speed, this operation will complete asynchronously. A successful return from this command means the starting of the agent is in progress. If you need to rely on the agent to have completed startup, you should wait for it's state to become RUNNING.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/start"
						}
					}
				},
				{
					"name": "Stop",
					"value": "Stop",
					"action": "Show the agent's primary IP address",
					"description": "Agent primary IP address",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/stop"
						}
					}
				},
				{
					"name": "Agent Store Copy",
					"value": "Agent Store Copy",
					"action": "This command copies the variable store from the other agent to this agent.",
					"description": "This command copies the variable store from the other agent to this agent.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/store/copy/{{$parameter[\"otherAgent\"]}}"
						}
					}
				},
				{
					"name": "Agent Store Exists",
					"value": "Agent Store Exists",
					"action": "This command can be used as a predicate to ascertain the existence of a given variable.",
					"description": "It returns \"1\" if the variable exists, else \"0\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/store/exists/{{$parameter[\"var\"]}}"
						}
					}
				},
				{
					"name": "Agent Store Get",
					"value": "Agent Store Get",
					"action": "Fetches the value associated with a variable.",
					"description": "The value will be returned as a string (like all Tcl values).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/store/get/{{$parameter[\"var\"]}}"
						}
					}
				},
				{
					"name": "Agent Store List",
					"value": "Agent Store List",
					"action": "This command will return the list of variables in the said scope.",
					"description": "The list will be a Tcl format list with curly braces \"{}\" around each list element. These elements in turn are space separated.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/store/list"
						}
					}
				},
				{
					"name": "Agent Store Lreplace",
					"value": "Agent Store Lreplace",
					"action": "These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.",
					"description": "These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/store/lreplace/{{$parameter[\"var\"]}}/{{$parameter[\"index\"]}}"
						}
					}
				},
				{
					"name": "Agent Store Persists",
					"value": "Agent Store Persists",
					"action": "This command can be used as a predicate to ascertain the persistence of a given variable.",
					"description": "It returns \"1\" if the variable is persistent, else \"0\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/store/persists/{{$parameter[\"var\"]}}"
						}
					}
				},
				{
					"name": "Agent Store Set",
					"value": "Agent Store Set",
					"action": "These commands allow the creation of a new variable, or changing an existing value.",
					"description": "The append sub-command will append the value to an existing variable, or create a new one. The set sub-command will overwrite an existing variable, or create a new one. The optional persist flag can be used to indicate if the variable is to be persistent as described above. By default a value of '0' will be implied for the persist flag. To avoid mistakes, for existing variables the persist flag can only be set. If you want to reset it, you first need to unset the variable.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/store/set/{{$parameter[\"var\"]}}/{{$parameter[\"persist\"]}}"
						}
					}
				},
				{
					"name": "Agent Store Unset",
					"value": "Agent Store Unset",
					"action": "Deletes a variable which is currently defined.",
					"description": "This will cleanup persistent variables if needed",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/store/unset/{{$parameter[\"var\"]}}"
						}
					}
				},
				{
					"name": "Add Timer Script",
					"value": "Add Timer Script",
					"action": "Add a new timer script to be executed at specified interval (in msec) with the specified argument.",
					"description": "Add a new timer script to be executed at specified interval (in msec) with the specified argument.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/timer/script/add/{{$parameter[\"script\"]}}/{{$parameter[\"interval\"]}}/{{$parameter[\"arg\"]}}"
						}
					}
				},
				{
					"name": "Del Timer Script",
					"value": "Del Timer Script",
					"action": "Remove a timer script from the execution list.",
					"description": "The first scheduled script that matches the script name, and optionally the interval and argument will be deleted.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/timer/script/delete/{{$parameter[\"script\"]}}/{{$parameter[\"interval\"]}}/{{$parameter[\"arg\"]}}"
						}
					}
				},
				{
					"name": "List Timer Scripts",
					"value": "List Timer Scripts",
					"action": "List the timer scripts currently running along with the their intervals.",
					"description": "The command mimic timer script list lists global timer scripts, the command /mimic/timer/script/{agentNum}/list is the per-agent equivalent NOTE Global timer scripts run globally but within them you can address individual agents using {agentNum}. To schedule timerscripts for an individual agent, use /mimic/timer/script/{agentNum}.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/timer/script/list"
						}
					}
				},
				{
					"name": "Trap Config Add",
					"value": "Trap Config Add",
					"action": "Add a trap destination to the set of destinations.",
					"description": "Add a trap destination to the set of destinations.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/trap/config/add/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Trap Config Del",
					"value": "Trap Config Del",
					"action": "Remove a trap destination from the set of destinations.",
					"description": "Remove a trap destination from the set of destinations.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/trap/config/delete/{{$parameter[\"IP\"]}}/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Trap Config List",
					"value": "Trap Config List",
					"action": "List the set of trap destinations for this agent instance.",
					"description": "Each trap destination is identified with an IP address and a port number. The default port number is the standard SNMP trap port 162.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/trap/config/list"
						}
					}
				},
				{
					"name": "Trap List",
					"value": "Trap List",
					"action": "List the outstanding asynchronous traps for this agent instance.",
					"description": "List the outstanding asynchronous traps for this agent instance.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/trap/list"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/add/{IP}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"New"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"New"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "Primary IP",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"New"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"New"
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
						"Agent"
					],
					"operation": [
						"New"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/from/add/{IP}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From Add"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to add the IP source",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From Add"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP of the port, 0.0.0.0 for any",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From Add"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "port of the source, 0 for any",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From Add"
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
						"Agent"
					],
					"operation": [
						"From Add"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/agent/{agentNum}/from/delete/{IP}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From Del"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to delete the IP source",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From Del"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP of the source",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From Del"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "port of the source",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From Del"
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
						"Agent"
					],
					"operation": [
						"From Del"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/from/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the IP sources",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"From List"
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
						"Agent"
					],
					"operation": [
						"From List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/changed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Changed"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the indicator",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Changed"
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
						"Agent"
					],
					"operation": [
						"Get Changed"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/config_changed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Config Changed"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the indicator",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Config Changed"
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
						"Agent"
					],
					"operation": [
						"Get Config Changed"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/delay",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Delay"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the delay time",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Delay"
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
						"Agent"
					],
					"operation": [
						"Get Delay"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/drops",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Drops"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the drop rate",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Drops"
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
						"Agent"
					],
					"operation": [
						"Get Drops"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/host",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Host"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Host"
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
						"Agent"
					],
					"operation": [
						"Get Host"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/inform_timeout",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Inform Timeout"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the timeout setting",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Inform Timeout"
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
						"Agent"
					],
					"operation": [
						"Get Inform Timeout"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/interface",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Interface"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary interface",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Interface"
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
						"Agent"
					],
					"operation": [
						"Get Interface"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/mask",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Mask"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary interface",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Mask"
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
						"Agent"
					],
					"operation": [
						"Get Mask"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/mibs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Mibs"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the MIB triplets",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Mibs"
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
						"Agent"
					],
					"operation": [
						"Get Mibs"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/num_starts",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Number Starts"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the count",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Number Starts"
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
						"Agent"
					],
					"operation": [
						"Get Number Starts"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/oiddir",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Oiddir"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the directory path",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Oiddir"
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
						"Agent"
					],
					"operation": [
						"Get Oiddir"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/owner",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Owner"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the owner",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Owner"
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
						"Agent"
					],
					"operation": [
						"Get Owner"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/pdusize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Pdusize"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the PDU size",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Pdusize"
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
						"Agent"
					],
					"operation": [
						"Get Pdusize"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/port",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Port"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary SNMP port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Port"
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
						"Agent"
					],
					"operation": [
						"Get Port"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/privdir",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Privdir"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the directory path",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Privdir"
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
						"Agent"
					],
					"operation": [
						"Get Privdir"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/protocol",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Protocols"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the protocols arrary",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Protocols"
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
						"Agent"
					],
					"operation": [
						"Get Protocols"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/read",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Read Community"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the SNMP read community string",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Read Community"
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
						"Agent"
					],
					"operation": [
						"Get Read Community"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/scen",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Scen"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the first scenario number",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Scen"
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
						"Agent"
					],
					"operation": [
						"Get Scen"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/sim",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Sim"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the first simulation name",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Sim"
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
						"Agent"
					],
					"operation": [
						"Get Sim"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Starttime"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the relative start time",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Starttime"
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
						"Agent"
					],
					"operation": [
						"Get Starttime"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/state",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Agent State"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Agent State"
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
						"Agent"
					],
					"operation": [
						"Get Agent State"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/state_changed",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get State Changed"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the indicator",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get State Changed"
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
						"Agent"
					],
					"operation": [
						"Get State Changed"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Statistics"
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
						"Agent"
					],
					"operation": [
						"Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the indicator",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Trace"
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
						"Agent"
					],
					"operation": [
						"Get Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/validate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Validate"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the bitmask integer",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Validate"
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
						"Agent"
					],
					"operation": [
						"Get Validate"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/get/write",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Write Community"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the SNMP write community string",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Get Write Community"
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
						"Agent"
					],
					"operation": [
						"Get Write Community"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/halt",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Halt"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Halt"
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
						"Agent"
					],
					"operation": [
						"Halt"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/ipalias/add/{IP}/{port}/{mask}/{interface}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Add Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to add the IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Add Ipalias"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP address , IPv4 or IPv6",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Add Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "SNMP port , 0 or empty for default",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Add Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Mask",
			"name": "mask",
			"required": true,
			"description": "Netmask, empty for default",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Add Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Interface",
			"name": "interface",
			"required": true,
			"description": "Interface. Empty for default",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Add Ipalias"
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
						"Agent"
					],
					"operation": [
						"Add Ipalias"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/agent/{agentNum}/ipalias/delete/{IP}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Del Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to delete the IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Del Ipalias"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP address , IPv4 or IPv6",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Del Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "SNMP port , 0 or empty for default",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Del Ipalias"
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
						"Agent"
					],
					"operation": [
						"Del Ipalias"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/ipalias/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"List Ipaliases"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the IP alias list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"List Ipaliases"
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
						"Agent"
					],
					"operation": [
						"List Ipaliases"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/ipalias/start/{IP}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Start Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to start the IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Start Ipalias"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP address , IPv4 or IPv6",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Start Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "SNMP port , 0 or empty for default",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Start Ipalias"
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
						"Agent"
					],
					"operation": [
						"Start Ipalias"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/ipalias/status/{IP}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Status Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show status of the IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Status Ipalias"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP address , IPv4 or IPv6",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Status Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "SNMP port , 0 or empty for default",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Status Ipalias"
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
						"Agent"
					],
					"operation": [
						"Status Ipalias"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/ipalias/stop/{IP}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Stop Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to stop the IP alias",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Stop Ipalias"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP address , IPv4 or IPv6",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Stop Ipalias"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "SNMP port , 0 or empty for default",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Stop Ipalias"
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
						"Agent"
					],
					"operation": [
						"Stop Ipalias"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/pause",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Pause Now"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Pause Now"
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
						"Agent"
					],
					"operation": [
						"Pause Now"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/{prot}/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Protocol Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the protocol configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Protocol Get Config"
					]
				}
			}
		},
		{
			"displayName": "Prot",
			"name": "prot",
			"required": true,
			"description": "Protocol to show configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Protocol Get Config"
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
						"Agent"
					],
					"operation": [
						"Protocol Get Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/reload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Reload"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Reload"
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
						"Agent"
					],
					"operation": [
						"Reload"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/agent/{agentNum}/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Remove"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Remove"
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
						"Agent"
					],
					"operation": [
						"Agent Remove"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/resume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Resume"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Resume"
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
						"Agent"
					],
					"operation": [
						"Resume"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/save",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Save"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to save",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Save"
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
						"Agent"
					],
					"operation": [
						"Save"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/delay/{delay}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Delay"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the delay time",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Delay"
					]
				}
			}
		},
		{
			"displayName": "Delay",
			"name": "delay",
			"required": true,
			"description": "Delay time of the agent",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Delay"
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
						"Agent"
					],
					"operation": [
						"Set Delay"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/drops/{drops}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Drops"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the drop rate",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Drops"
					]
				}
			}
		},
		{
			"displayName": "Drops",
			"name": "drops",
			"required": true,
			"description": "Drop rate of the agent",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Drops"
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
						"Agent"
					],
					"operation": [
						"Set Drops"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/host/{host}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Host"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Host"
					]
				}
			}
		},
		{
			"displayName": "Host",
			"name": "host",
			"required": true,
			"description": "Primary IP of the agent",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Host"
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
						"Agent"
					],
					"operation": [
						"Set Host"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/inform_timeout/{inform_timeout}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Inform Timeout"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the timeout setting",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Inform Timeout"
					]
				}
			}
		},
		{
			"displayName": "Inform Timeout",
			"name": "inform_timeout",
			"required": true,
			"description": "Tmeout setting",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Inform Timeout"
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
						"Agent"
					],
					"operation": [
						"Set Inform Timeout"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/interface/{interface}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Interface"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the primary interface",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Interface"
					]
				}
			}
		},
		{
			"displayName": "Interface",
			"name": "interface",
			"required": true,
			"description": "Primary interface of the agent",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Interface"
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
						"Agent"
					],
					"operation": [
						"Set Interface"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/mask/{mask}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Mask"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the primary IP address mask",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Mask"
					]
				}
			}
		},
		{
			"displayName": "Mask",
			"name": "mask",
			"required": true,
			"description": "Mask to set for the agent primary IP address",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Mask"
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
						"Agent"
					],
					"operation": [
						"Set Mask"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/mibs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Mibs"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the MIB triplets",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Mibs"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "json",
			"default": "{}",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Mibs"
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
						"Agent"
					],
					"operation": [
						"Set Mibs"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/oiddir/{oiddir}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Oiddir"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the directory path",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Oiddir"
					]
				}
			}
		},
		{
			"displayName": "Oiddir",
			"name": "oiddir",
			"required": true,
			"description": "Directory path for the agent",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Oiddir"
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
						"Agent"
					],
					"operation": [
						"Set Oiddir"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/owner/{owner}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Owner"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the owner",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Owner"
					]
				}
			}
		},
		{
			"displayName": "Owner",
			"name": "owner",
			"required": true,
			"description": "Owner of the agent",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Owner"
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
						"Agent"
					],
					"operation": [
						"Set Owner"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/pdusize/{pdusize}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Pdusize"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the PDU size",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Pdusize"
					]
				}
			}
		},
		{
			"displayName": "Pdusize",
			"name": "pdusize",
			"required": true,
			"description": "PDU size setting for the agent",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Pdusize"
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
						"Agent"
					],
					"operation": [
						"Set Pdusize"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/port/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Port"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the primary SNMP port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Port"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "Primary SNMP port of the agent",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Port"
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
						"Agent"
					],
					"operation": [
						"Set Port"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/privdir/{privdir}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Privdir"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the directory path",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Privdir"
					]
				}
			}
		},
		{
			"displayName": "Privdir",
			"name": "privdir",
			"required": true,
			"description": "Directory path for the agent",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Privdir"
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
						"Agent"
					],
					"operation": [
						"Set Privdir"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/protocol",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Protocols"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the protocols arrary",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Protocols"
					]
				}
			}
		},
		{
			"displayName": "Body",
			"name": "body",
			"type": "string",
			"default": "",
			"description": "Protocol string",
			"routing": {
				"request": {
					"body": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Protocols"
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
						"Agent"
					],
					"operation": [
						"Set Protocols"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/read/{read}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Read Community"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the SNMP read community string",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Read Community"
					]
				}
			}
		},
		{
			"displayName": "Read",
			"name": "read",
			"required": true,
			"description": "SNMP read community string",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Read Community"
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
						"Agent"
					],
					"operation": [
						"Set Read Community"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/start/{start}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Starttime"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the relative start time",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Starttime"
					]
				}
			}
		},
		{
			"displayName": "Start",
			"name": "start",
			"required": true,
			"description": "Relative start time of the agent",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Starttime"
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
						"Agent"
					],
					"operation": [
						"Set Starttime"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/trace/{trace}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set trace setting",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Trace",
			"name": "trace",
			"required": true,
			"description": "Trace setting for the agent",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Trace"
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
						"Agent"
					],
					"operation": [
						"Set Trace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/validate/{validate}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Validate"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the bitmask integer",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Validate"
					]
				}
			}
		},
		{
			"displayName": "Validate",
			"name": "validate",
			"required": true,
			"description": "Bitmask integer to set",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Validate"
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
						"Agent"
					],
					"operation": [
						"Set Validate"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/set/write/{write}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Write Community"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SNMP write community string",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Write Community"
					]
				}
			}
		},
		{
			"displayName": "Write",
			"name": "write",
			"required": true,
			"description": "SNMP write community string",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Set Write Community"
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
						"Agent"
					],
					"operation": [
						"Set Write Community"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/start",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Start"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Start"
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
						"Agent"
					],
					"operation": [
						"Start"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/stop",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Stop"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the primary IP",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Stop"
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
						"Agent"
					],
					"operation": [
						"Stop"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/store/copy/{otherAgent}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Copy"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Copy"
					]
				}
			}
		},
		{
			"displayName": "Other Agent",
			"name": "otherAgent",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Copy"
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
						"Agent"
					],
					"operation": [
						"Agent Store Copy"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/store/exists/{var}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Exists"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Exists"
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
						"Agent"
					],
					"operation": [
						"Agent Store Exists"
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
						"Agent"
					],
					"operation": [
						"Agent Store Exists"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/store/get/{var}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Get"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Get"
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
						"Agent"
					],
					"operation": [
						"Agent Store Get"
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
						"Agent"
					],
					"operation": [
						"Agent Store Get"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/store/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store List"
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
						"Agent"
					],
					"operation": [
						"Agent Store List"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/store/lreplace/{var}/{index}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Lreplace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Lreplace"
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
						"Agent"
					],
					"operation": [
						"Agent Store Lreplace"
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
						"Agent"
					],
					"operation": [
						"Agent Store Lreplace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/store/lreplace/{var}/{index}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Lreplace"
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
						"Agent"
					],
					"operation": [
						"Agent Store Lreplace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/store/persists/{var}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Persists"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Persists"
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
						"Agent"
					],
					"operation": [
						"Agent Store Persists"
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
						"Agent"
					],
					"operation": [
						"Agent Store Persists"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/store/set/{var}/{persist}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Set"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Set"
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
						"Agent"
					],
					"operation": [
						"Agent Store Set"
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
						"Agent"
					],
					"operation": [
						"Agent Store Set"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/store/set/{var}/{persist}<br/><br/>There's no body available for request, kindly use HTTP Request node to send body",
			"name": "operation",
			"type": "notice",
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Set"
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
						"Agent"
					],
					"operation": [
						"Agent Store Set"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/store/unset/{var}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Unset"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent of the value space",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Agent Store Unset"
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
						"Agent"
					],
					"operation": [
						"Agent Store Unset"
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
						"Agent"
					],
					"operation": [
						"Agent Store Unset"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/timer/script/add/{script}/{interval}/{arg}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Add Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the timer script list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Add Timer Script"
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
						"Agent"
					],
					"operation": [
						"Add Timer Script"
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
						"Agent"
					],
					"operation": [
						"Add Timer Script"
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
						"Agent"
					],
					"operation": [
						"Add Timer Script"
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
						"Agent"
					],
					"operation": [
						"Add Timer Script"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/agent/{agentNum}/timer/script/delete/{script}/{interval}/{arg}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Del Timer Script"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the timer script list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Del Timer Script"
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
						"Agent"
					],
					"operation": [
						"Del Timer Script"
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
						"Agent"
					],
					"operation": [
						"Del Timer Script"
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
						"Agent"
					],
					"operation": [
						"Del Timer Script"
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
						"Agent"
					],
					"operation": [
						"Del Timer Script"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/timer/script/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"List Timer Scripts"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to return the timer script list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"List Timer Scripts"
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
						"Agent"
					],
					"operation": [
						"List Timer Scripts"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/trap/config/add/{IP}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config Add"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to add the destination",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config Add"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP of the destination",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config Add"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "port of the destination",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config Add"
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
						"Agent"
					],
					"operation": [
						"Trap Config Add"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/agent/{agentNum}/trap/config/delete/{IP}/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config Del"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to delete the destination",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config Del"
					]
				}
			}
		},
		{
			"displayName": "IP",
			"name": "IP",
			"required": true,
			"description": "IP of the destination",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config Del"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "port of the destination",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config Del"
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
						"Agent"
					],
					"operation": [
						"Trap Config Del"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/trap/config/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the IP alias list",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap Config List"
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
						"Agent"
					],
					"operation": [
						"Trap Config List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/trap/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to list the traps",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Agent"
					],
					"operation": [
						"Trap List"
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
						"Agent"
					],
					"operation": [
						"Trap List"
					]
				}
			}
		},
];
