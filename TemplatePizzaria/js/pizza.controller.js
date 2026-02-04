/*
controle para linkar no modulo pizza
dentro do modulo pizzaria temos o controle chamado "PizzariaController"

controller = função que serve como parte da logica da aplicação
*/
angular.module("Pizzaria")
.component("appHeader", {
  template: `
    <header class="header">
      <h1>{{ $ctrl.titulo }}</h1>
      <span ng-if="$ctrl.total > 0">
        {{ $ctrl.total }} pedidos
      </span>
      <span ng-if="$ctrl.total === 0">
        Nenhum pedido
      </span>
    </header>
  `,
  bindings: {
    titulo: "@",
    total: "<"
  }
});

angular.module("Pizzaria")
.controller("PizzariaController", function ($scope) {



$scope.pedidos = [];


  // objeto do formulário
  $scope.novoPedido = {};

  // guarda o id que está sendo editado (quando for edição)
  $scope.editandoId = null;

  $scope.editarPedido = function (p) {
    // copia pro form (isso preenche os inputs)
    $scope.novoPedido = angular.copy(p);

    // marca que agora estamos editando este id
    $scope.editandoId = p.id;
  };

  $scope.salvarPedido = function () {
    var pedido = angular.copy($scope.novoPedido);

    $scope.novoPedido.fatias = Number($scope.novoPedido.fatias)

    // se estiver editando: atualiza
    if ($scope.editandoId !== null) {
      var index = $scope.pedidos.findIndex(function (p) {
        return p.id === $scope.editandoId;
      });

      if (index !== -1) {
        // mantém o id original
        pedido.id = $scope.editandoId;
        $scope.pedidos[index] = pedido;
      }

      // sai do modo edição
      $scope.editandoId = null;

    } else {
      // se não estiver editando: cria novo
      pedido.id = Date.now();
      $scope.pedidos.push(pedido);
    }



    // limpa o form
    $scope.novoPedido = {};
  };

  $scope.removerPedido = function (id) {
    var confirmar = confirm("Você tem certeza que quer excluir esse pedido?");
    if (!confirmar) return;

    var index = $scope.pedidos.findIndex(function (p) {
      return p.id === id;
    });

    if (index !== -1) {
      $scope.pedidos.splice(index, 1);
    }

    // se estava editando o mesmo pedido que foi removido, limpa
    if ($scope.editandoId === id) {
      $scope.editandoId = null;
      $scope.novoPedido = {};
    }
  };

});

