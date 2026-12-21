(function(request,response){
    try {
        response.setHeader('Cache-Control','no-store');
        var body = request.body.data;
        // Operator-only demo probe. No order identifiers or values leave this scope.
        if (body.action === 'check_demo_orders') {
            if (!gs.hasRole('admin')) throw Error('denied');
            function firstOrder(table, id) {
                var row = new GlideRecordSecure(table);
                if (!row.isValid() || !row.isValidField('order_id') ||
                    !row.isValidField('order_status')) throw Error('unmapped');
                if (id) row.addQuery('order_id',id);
                row.setLimit(1);
                row.query();
                if (!row.next() || !row.getValue('order_id') ||
                    !row.getValue('order_status')) throw Error('unmapped');
                return {id:String(row.getValue('order_id')),state:String(row.getValue('order_status'))};
            }
            try {
                var left = firstOrder('df_orders_sf');
                var right = firstOrder('df_orders_dbx',left.id);
                if (left.id !== right.id) throw Error('unmapped');
                response.setBody({source:'demo_orders',status:left.state === right.state ?
                    'consistent_sample' : 'different_sample',eligible:false});
            } catch (unavailable) {
                response.setBody({source:'demo_orders',status:'unavailable',eligible:false});
            }
            return;
        }
        if (body.action === 'agent_sample') {
            if (!gs.hasRole('admin')) throw Error('denied');
            var run = new DecisionEngine().read(body.id);
            if (!run.own || run.result.source !== 'simulation') throw Error('denied');
            var row = new GlideRecord('x_snc_lp_entitle_run');
            if (!row.get(body.id)) throw Error('missing');
            var input = JSON.parse(JSON.parse(row.getValue('snapshot')).request).input;
            if (JSON.stringify(input) !== JSON.stringify({"tenant":"north","contract":"C2"})) throw Error('invalid');
            var answer = new sn_aia.AiAgentRuntimeUtil().startAiAgentConversation({
                targetRecordId:body.id,targetTable:'x_snc_lp_entitle_run',usecaseId:'23cb2725f60849c2b35d264f8afb4a85',
                conversationUser:gs.getUserID(),objective:'Evaluate this synthetic JSON with your assigned tool and report the decision: '+JSON.stringify({"tenant":"north","contract":"C2"})
            });
            response.setBody({execution:answer});
            return;
        }
        response.setBody(new DecisionEngine().execute(body));
    } catch(err) {
        var reason = String(err.message);
        var codes = {denied:403,missing:404,blocked:409,conflict:409,stale:409,unmapped:503,ambiguous:409};
        response.setStatus(codes[reason] || 422);
        response.setBody({error:codes[reason] ? reason : 'invalid'});
    }
})(request,response);
