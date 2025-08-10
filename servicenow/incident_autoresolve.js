// Sample Glide script to call external orchestrator (run by Flow Designer script step)
(function execute(inputs, outputs) {
  var incident = inputs.incident; // sys_id or JSON object
  // Build payload
  var payload = {
    sys_id: incident.sys_id || incident,
    short_description: incident.short_description,
    description: incident.description,
    cmdb_ci: incident.cmdb_ci
  };
  var r = new sn_ws.RESTMessageV2();
  r.setHttpMethod('POST');
  r.setEndpoint('https://YOUR_ORCHESTRATOR_HOST/api/orchestrate_incident');
  r.setRequestHeader('Content-Type', 'application/json');
  r.setRequestHeader('Authorization', 'Bearer ${YOUR_SERVICE_TOKEN}');
  r.setRequestBody(JSON.stringify(payload));
  var resp = r.execute();
  var body = resp.getBody();
  // Parse and create tasks based on response
  // NOTE: error handling and retries needed in production
  outputs.orchestrator_response = body;
})(inputs, outputs);
