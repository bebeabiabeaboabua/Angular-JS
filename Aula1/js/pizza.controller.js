/*
controle para linkar no modulo pizza
dentro do modulo pizzaria temos o controle chamado "PizzariaController"

controller = função que serve como parte da logica da aplicação
*/

angular.module("Pizzaria")
.controller("PizzariaController", function ($scope) {
    $scope.titulo = "Turma DTA 2025 - 2026";
    $scope.aluno = "bia";

    /*valor dinamico de variavel*/
    $scope.name = $scope.name;

    $scope.pedido = [
        'Batata frita',
        'Pizza doce de confete',
        'Cogumelos venenosos'
    ];

    $scope.send = function (valor){
        $scope.pedido.push(valor)
    }

});
